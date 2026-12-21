const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('main.js', 'utf8');
const defaults = require('./Info.json').preferenceDefaults;

function fixture(files = new Map()) {
  const player = { path: '/one/a.mp4', t: 0, files, keys: {}, handlers: {}, errors: [] };
  const iina = {
    console: { error: e => player.errors.push(e) },
    preferences: { get: k => defaults[k] },
    core: { status: {}, window: { loaded: true }, osd() {}, seekTo: t => player.t = t },
    mpv: { getString: () => player.path, getNumber: () => player.t },
    utils: { preferredLocalizations: () => ['en'], prompt: () => player.note, ask: () => true },
    file: { exists: p => files.has(p), read: p => files.get(p), write: (p,v) => files.set(p,v) },
    menu: { addItem() {}, item: (_, run, opts) => player.keys[opts.keyBinding] = run },
    sidebar: { loadFile() {}, onMessage: (n,f) => player.handlers[n] = f,
      postMessage: (_,state) => player.state = state },
    event: { on() {} }
  };
  vm.runInNewContext(source, { iina });
  player.act = (action,id,path = player.path) => player.handlers.action({ action,id,path });
  player.handlers.ready();
  return player;
}

test('points, range validation, restart, navigation and removal', () => {
  const a = fixture();
  a.keys.o();
  a.keys.b();
  a.t = 4.1234;
  a.keys.i();
  a.t = 2;
  a.keys.i();
  a.keys.o();
  a.act('json');
  assert.equal(a.files.size,1);
  const b = fixture(a.files);
  assert.equal(b.state.pending,4.123);
  b.t = 8;
  b.keys.o();
  assert.equal(b.state.marks.length,2);
  b.keys.j();
  assert.equal(b.t,4.123);
  b.keys.j();
  assert.equal(b.t,0);
  b.keys.k();
  assert.equal(b.t,4.123);
  b.act('remove', b.state.marks[1].id);
  assert.equal(b.state.marks.length,1);
  assert.deepEqual(b.errors,[]);
});

test('one media file per export, no private paths or overwrites', () => {
  const a = fixture();
  a.keys.b();
  a.note = '=1,"中文"';
  a.act('note');
  a.act('csv');
  assert.ok(a.files.get('/one/a.csv').includes(`"'=1,""中文"""`));
  a.files.set('/one/a.json','keep');
  a.act('json');
  assert.equal(a.files.get('/one/a.json'),'keep');
  const text = a.files.get('/one/a (2).json');
  assert.ok(!text.includes('/one/'));
  assert.equal(JSON.parse(text).marks[0].note,a.note);
  a.path = '/two/a.mp4';
  a.act('point',null,'/one/a.mp4');
  a.act('json');
  assert.ok(!a.files.has('/two/a.json'));
  a.t = 7;
  a.keys.b();
  a.act('json');
  assert.equal(JSON.parse(a.files.get('/two/a.json')).marks[0].note,'');
  assert.deepEqual(a.errors,[]);
});

test('streams, invalid positions, cancelled ranges and unreadable data', () => {
  const a = fixture();
  a.path = 'https://example.org/video';
  a.keys.b();
  a.path = '/one/a.mp4';
  a.t = NaN;
  a.keys.b();
  assert.equal(a.files.size,0);
  a.t = 0;
  a.keys.i();
  a.act('cancel');
  assert.equal(a.state.pending,null);
  const key = [...a.files.keys()][0];
  a.files.set(key,'broken');
  a.keys.b();
  assert.equal(a.files.get(key),'broken');
  assert.equal(a.errors.length,2);
});
