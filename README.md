<p align="center">
  <strong>English</strong> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

Mark a moment with **B**, or press **I** and **O** to save a range while watching a local video in [IINA](https://iina.io/). Add notes later and hand off just that video's JSON or CSV to an editor or a script.

[Download the plugin](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## Install

In IINA Settings → Plugins, install from GitHub using `VailElla/iina-marks`. Alternatively open the downloaded `.iinaplgz` with IINA. Enable **IINA Marks** and reopen your video. Tested with IINA 1.5.2 on Apple silicon. No additional tools are required.

| Key | Action |
| --- | --- |
| B | Save a point immediately |
| I | Start a range |
| O | End the range at a later position |
| J / K | Go to the previous or next mark, wrapping at either end |
| Control + M | Open the Marks sidebar |

Press letter keys without Shift. All actions are available in the Plugin menu. To avoid conflicts with another plugin, change the mpv key names in the plugin preferences or enter `none`, then restart IINA.

## Review and export

Click a time in the sidebar to jump to it. **Note** replaces the note on that row. Use **×** to remove a mark after confirmation. Points can be added inside a range. Finish or cancel an open range before exporting.

Click **JSON** or **CSV** at the bottom of the sidebar. For `Interview.mp4`, the plugin creates `Interview.json` or `Interview.csv` beside the source. Existing filenames get a numeric suffix. The directory must be writable. Each export includes the filename and only that video's marks in chronological order. Use JSON to preserve note text exactly. CSV adds an apostrophe before formula-like text for spreadsheet readers.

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

## Storage and privacy

Marks and unfinished ranges are saved automatically in the plugin's local data directory, keyed by absolute file path. Moving or renaming a video breaks the association. Export first. Replacing a video at the same path reuses its marks. Exports omit the parent path. They are handoff files and cannot be imported in this version.

The plugin uses IINA's on-screen display and file access for local storage and exports. It makes no network requests, runs no external commands and never writes to the video. Notes and filenames can contain private information. Review them before sharing.

## Development

Run `node --test test.js` with Node.js 22 or later. Run `./package.sh` on macOS to build the release archive. The plugin itself uses plain JavaScript and HTML. For a playback check, use a disposable video, mark two points and a range in full screen, add a note, reopen, seek and compare both exports.

The J/K navigation convention was inspired by [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro). This plugin was developed independently with OpenAI Codex. Licensed under the [MIT License](LICENSE).
