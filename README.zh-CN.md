<p align="center">
  <a href="./README.en.md">English</a> &nbsp;·&nbsp; <strong>简体中文</strong> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

在 [IINA](https://iina.io/) 播放本地视频时，按 **B** 打点，或按 **I** 和 **O** 标记片段的起止位置。之后可以补充备注，并将该视频的 JSON 或 CSV 文件交给剪辑人员或处理脚本。

[下载插件](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## 安装

在 IINA 设置 → 插件中，使用 `VailElla/iina-marks` 从 GitHub 安装。或者，使用 IINA 打开下载的 `.iinaplgz` 文件。启用 **IINA Marks**，然后重新打开您的视频。已在 Apple 芯片上的 IINA 1.5.2 版本上测试。无需其他工具。

| 键 | 操作 |
| --- | --- |
| B | 立即打点 |
| I | 开始一个范围 |
| O | 在稍后的位置结束该范围 |
| J / K | 前往上一个或下一个标记点，在两端循环 |
| Control + M | 打开标记侧边栏 |

无需使用 Shift 键按字母键。所有操作均可在插件菜单中进行。为避免与其他插件冲突，请在插件偏好设置中更改 mpv 键名，或输入 `none`，然后重启 IINA。

## 查看与导出

在侧边栏中点击时间即可跳转至该时间。**备注**会替换该行上的备注。确认后使用**×**移除标记。可以在范围内添加单点标记。导出前完成或取消已打开的范围。

在侧边栏底部点击 **JSON** 或 **CSV**。对于 `Interview.mp4`，插件会在源文件旁创建 `Interview.json` 或 `Interview.csv`。现有文件名会添加数字后缀。目录必须可写。每次导出都会包含文件名，且仅包含该视频的标记，并按时间顺序排列。使用 JSON 可精确保留注释文本。CSV 会在类似公式的文本前添加撇号，以便 电子表格软件识别。

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## 存储与隐私

标记和未完成范围会自动保存在插件的本地数据目录中，以绝对文件路径为键。移动或重命名视频会破坏关联。请先导出。在同一路径替换视频会复用其标记。导出时会省略父路径。它们是交接文件，在此版本中无法导入。

该插件利用 IINA 的屏幕显示和文件访问功能进行本地存储和导出。它不会发起网络请求，不运行外部命令，也绝不会写入视频。笔记和文件名可能包含私人信息。分享前请仔细查看。

## 开发

使用 Node.js 22 或更高版本运行 `node --test test.js`。在 macOS 上运行 `./package.sh` 以构建发布归档。该插件本身使用纯 JavaScript 和 HTML。若要进行播放检查，请使用测试视频，在全屏模式下标记两个点和一段范围，添加备注，重新打开，跳转，并比较这两个导出结果。

J/K导航约定灵感来源于 [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro)。该插件是独立开发的，使用了 OpenAI Codex。采用 [MIT 许可证](LICENSE) 授权。
