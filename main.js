'use strict';

const { core, mpv, file, sidebar, menu, event, utils, preferences } = iina;
const zh = /^zh/i.test(utils.preferredLocalizations()[0] || '');
const tr = (en, cn) => zh ? cn : en;
const tell = (en, cn) => core.osd(tr(en, cn));
const nameOf = path => path.split('/').pop();
const media = () => {
  const path = mpv.getString('path');
  return path && path.startsWith('/') && !core.status.idle ? path : '';
};
const seconds = () => {
  const t = mpv.getNumber('time-pos');
  if (!Number.isFinite(t) || t < 0) throw Error('No playback position');
  return Math.round(t * 1000) / 1000;
};
const clock = t => {
  const pad = n => String(Math.floor(n)).padStart(2, '0');
  return [t / 3600, t / 60 % 60, t % 60].map(pad).join(':');
};

// The hash only selects a bucket. Compare full paths before using its contents.
function load(path) {
  let hash = 2166136261;
  for (let i = 0; i < path.length; i++) hash = Math.imul(hash ^ path.charCodeAt(i), 16777619);
  for (let slot = 0; ; slot++) {
    const key = '@data/' + (hash >>> 0).toString(16) + '-' + slot + '.json';
    if (!file.exists(key)) return { key, data: { path, marks: [], pending: null } };
    const data = JSON.parse(file.read(key, {}));
    if (typeof data.path !== 'string' || !Array.isArray(data.marks)) throw Error('Invalid marks');
    if (data.path === path) return { key, data };
  }
}

function csvText(value) {
  const text = String(value).replace(/^(?=\s*[=+@-]|[\t\r\n])/, "'");
  return '"' + text.replace(/"/g, '""') + '"';
}

function serialize(data, format) {
  const video = nameOf(data.path);
  const marks = data.marks.slice().sort((a, b) => a.start - b.start);
  if (format === 'json') return JSON.stringify({ version: 1, video, unit: 'seconds', marks }, null, 2);
  return '\uFEFFvideo,type,start_seconds,end_seconds,note\r\n' + marks.map(m =>
    [csvText(video), m.type, m.start, m.end ?? '', csvText(m.note)].join(',')
  ).join('\r\n') + '\r\n';
}

function exportFile(data, format) {
  if (data.pending !== null) return tell('Finish or cancel the open range first', '请先结束或取消当前区间');
  if (!data.marks.length) return tell('No marks yet', '还没有打点');
  const base = data.path.replace(/([^/])\.[^/.]+$/, '$1');
  let out = base + '.' + format;
  for (let n = 2; file.exists(out); n++) out = base + ' (' + n + ').' + format;
  const text = serialize(data, format);
  file.write(out, text);
  if (!file.exists(out)) throw Error('Export failed');
  core.osd(tr('Exported · ', '已导出 · ') + nameOf(out));
}

let ready = false;
function refresh() {
  if (!ready) return;
  const path = media();
  const data = path ? load(path).data : { marks: [], pending: null };
  sidebar.postMessage('state', { ...data, path, zh });
}

function guard(fn) {
  return (...args) => {
    try { fn(...args); }
    catch (err) {
      iina.console.error(String(err));
      tell('Marks error · check file access and storage', '操作失败，请检查文件权限和存储空间');
    }
  };
}

function act(action, msg = {}) {
  const path = media();
  if (!path) return tell('Open a local video first', '请先打开本地视频');
  if (msg.path && msg.path !== path) return refresh();
  const { key, data } = load(path);
  const marks = data.marks;
  const index = msg.id ? marks.findIndex(m => m.id === msg.id) : marks.length - 1;
  const mark = marks[index];
  let feedback;
  if (action === 'json' || action === 'csv') return exportFile(data, action);
  if (action === 'prev' || action === 'next') {
    if (!marks.length) return tell('No marks yet', '还没有打点');
    const t = seconds();
    const forward = action === 'next';
    const order = marks.slice().sort((a, b) => forward ? a.start - b.start : b.start - a.start);
    const target = order.find(m => forward ? m.start > t + 0.05 : m.start < t - 0.35) || order[0];
    core.seekTo(target.start);
    return core.osd(clock(target.start) + (target.note ? ' · ' + target.note.slice(0, 60) : ''));
  }
  if (action === 'cancel') {
    data.pending = null;
    feedback = tr('Range cancelled', '已取消区间');
  } else if (['point', 'in', 'out'].includes(action)) {
    const t = seconds();
    if (action === 'in') {
      if (data.pending !== null) return tell('Range already open', '已有开始点，请先结束或取消');
      data.pending = t;
      feedback = 'IN  ' + clock(t);
    } else {
      const range = action === 'out';
      if (range && data.pending === null) return tell('Set In first', '请先按开始键');
      if (range && t <= data.pending) return tell('Out must follow In', '结束时间必须晚于开始');
      marks.push({
        id: Date.now().toString(36) + '-' + marks.length,
        type: range ? 'range' : 'point', start: range ? data.pending : t,
        end: range ? t : null, note: ''
      });
      if (range) data.pending = null;
      feedback = (range ? 'OUT  ' : '●  ') + clock(t);
    }
  } else {
    if (!mark) return tell('No matching mark', '没有对应标记');
    if (action === 'jump') return core.seekTo(mark.start);
    if (action === 'remove') {
      if (!utils.ask(tr('Delete mark at ', '删除标记 ') + clock(mark.start) + '?')) return;
      marks.splice(index, 1);
      feedback = tr('Mark removed', '已删除标记');
    } else if (action === 'note') {
      const note = utils.prompt(tr('Replace note · ', '替换备注 · ') + clock(mark.start) + '\n' + mark.note);
      if (typeof note !== 'string') return;
      mark.note = note.trim();
      feedback = tr('Note saved', '已保存备注');
    } else return;
  }
  file.write(key, JSON.stringify(data));
  core.osd(feedback);
  refresh();
}

function setup() {
  ready = false;
  sidebar.loadFile('sidebar.html');
  sidebar.onMessage('ready', guard(() => { ready = true; refresh(); }));
  sidebar.onMessage('action', guard(msg => act(msg.action, msg)));
}
event.on('iina.window-loaded', guard(setup));
if (core.window.loaded) setup();
event.on('iina.file-loaded', guard(refresh));

function item(en, cn, action, pref) {
  const key = pref && preferences.get(pref);
  const run = action === 'show' ? () => { sidebar.show(); refresh(); } : () => act(action);
  menu.addItem(menu.item(tr(en, cn), guard(run), key && key !== 'none' ? { keyBinding: key } : {}));
}
item('Add Mark', '打点', 'point', 'markKey');
item('Mark In', '区间开始', 'in', 'inKey');
item('Mark Out', '区间结束', 'out', 'outKey');
item('Show Marks', '显示标记侧栏', 'show', 'panelKey');
item('Note on Last Mark', '给上一条标记加备注', 'note');
item('Export Video Marks as JSON', '导出当前视频 JSON', 'json');
item('Export Video Marks as CSV', '导出当前视频 CSV', 'csv');
item('Cancel In', '取消区间开始', 'cancel');
item('Previous Mark', '上一条标记', 'prev', 'prevKey');
item('Next Mark', '下一条标记', 'next', 'nextKey');
