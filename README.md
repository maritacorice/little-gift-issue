# THE LITTLE GIFT ISSUE.

恋人へのクリスマスプレゼントとして贈る、独立系ライフスタイルマガジン／ZINE風のインタラクティブなWebサイトです。

## ファイル構成

- `index.html`：全5ページの構成・テキスト
- `styles.css`：生成り・クリーム・ブラック・くすみレッドを基調とした雑誌風デザイン
- `script.js`：A/B分岐・選択の確定ロック・追加ヒントの開閉・`localStorage` による状態保持
- `README.md`：動作確認方法と公開手順

## ローカル環境での動作確認方法

1. ZIPファイルを解凍します。
2. フォルダ内の **`index.html`** をダブルクリックして、Chrome / Safari などのブラウザで開きます。
   - Pythonがインストールされている場合は、フォルダ内で以下を実行するとスマホ実機からも確認しやすくなります。
     ```bash
     python3 -m http.server 8000
     ```
     ブラウザで `http://localhost:8000` にアクセスしてください。

## テスト用リセット方法

一度AまたはBを選ぶと、`localStorage` に保存されて変更できない仕様になっています。
動作確認中にやり直したい場合は、以下のいずれかでリセットできます。

- **簡単な方法**：PAGE 05（最終ページ）下部にある `THE LITTLE GIFT ISSUE.` の文字を **5回連続タップ** するとリセット確認が表示されます。
- **ブラウザ操作**：開発者ツール → Application → Local Storage から `tlgi_selected_gift_2026` を削除して再読み込みします。

## 無料でインターネット上に公開する方法（GitHub Pages）

1. [GitHub](https://github.com/) にログインし、新しいリポジトリを作成します（例：`little-gift-issue`、Public推奨）。
2. リポジトリの画面で **uploading an existing file** をクリックし、`index.html` / `styles.css` / `script.js` をアップロードして **Commit changes** を押します。
3. 上部メニューの **Settings** → 左メニューの **Pages** を開きます。
4. **Build and deployment** の Branch を `main`（`/ (root)`）に設定して **Save** をクリックします。
5. 1〜2分後に表示される `https://<ユーザー名>.github.io/<リポジトリ名>/` のURLを恋人に送れば完了です。
