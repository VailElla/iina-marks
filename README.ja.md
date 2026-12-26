<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <strong>日本語</strong> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

**B**で一瞬をマークするか、[IINA](https://iina.io/)でローカル動画を視聴しながら範囲を保存するには**I**と**O**を押す。後でメモを追加し、その動画のJSONまたはCSVだけをエディターやスクリプトに渡す。

[プラグインをダウンロードする](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## インストール

IINA Settings → Pluginsで、GitHubから`VailElla/iina-marks`をインストールしてください。または、ダウンロードした`.iinaplgz`をIINAで開いてもよいです。**IINA Marks**を有効にして、動画を再開してください。Appleシリコン上のIINA 1.5.2でテスト済みです。追加のツールは不要です。

| キー | アクション |
| --- | --- |
| B | ポイントを即座に保存 |
| I | 範囲を開始 |
| O | 範囲を後の位置で終了 |
| J / K | 前のまたは次のマークに移動し、両端では循環 |
| Control + M | マークサイドバーを開く |

Shiftなしで文字キーを押してください。すべての操作はプラグインメニューで利用できます。別のプラグインとの競合を避けるには、プラグイン設定でmpvのキー名を変更するか、`none`を入力し、その後IINAを再起動してください。

## レビューとエクスポート

サイドバー内の時間をクリックすると、その時間にジャンプします。**Note**はその行にあるメモを置き換えます。**×**を使って確認後にマークを削除できます。ポイントは範囲内に追加できます。エクスポートする前に、開いている範囲を完了またはキャンセルしてください。

サイドバーの下部で**JSON**または**CSV**をクリックしてください。`Interview.mp4`の場合、プラグインはソースの隣に`Interview.json`または`Interview.csv`を作成します。既存のファイル名には数値の接尾辞が付きます。ディレクトリは書き込み可能でなければなりません。各エクスポートにはファイル名と、その動画のマークのみが時間順に含まれます。メモのテキストを正確に保持するにはJSONを使用してください。CSVは表計算ソフトで誤認されないように、数式のようなテキストの前にアポストロフィを追加します。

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

## ストレージとプライバシー

マークと未完了の範囲はプラグインのローカルデータディレクトリに自動的に保存され、絶対ファイルパスでキー付けされる。動画を移動したり名前を変更したりすると、関連付けが破損する。まずエクスポートする。同じパスにある動画を置き換えると、そのマークが再利用される。エクスポートでは親パスは省略される。これらはハンドオフファイルであり、このバージョンではインポートできない。

このプラグインは、ローカルストレージとエクスポートにIINAの画面上表示機能およびファイルアクセス機能を使用します。ネットワークリクエストは行わず、外部コマンドも実行せず、動画に書き込むことは決してありません。メモやファイル名にはプライベート情報が含まれる可能性があります。共有する前にそれらを確認してください。

## 開発

Node.js 22以降で `node --test test.js` を実行する。macOSでは `./package.sh` を実行してリリースアーカイブをビルドする。プラグイン自体はシンプルなJavaScriptとHTMLを使用する。再生確認には、使い捨て動画を使用し、画面全体で2点と範囲をマークし、メモを追加して再開し、シークし、2つのエクスポートを比較する。

J/Kナビゲーション方式は[Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro)に着想を得たものである。このプラグインはOpenAI Codexと共同で独立して開発された。[MITライセンス](LICENSE)の下でライセンスされている。
