# WebMCP Notepad

Vue 3 + TypeScript で作った WebMCP 対応メモ帳アプリ。

## 機能

- メモの作成・編集・削除・検索
- WebMCP でAIエージェントから操作可能

## WebMCP Tools

| ツール名 | 説明 |
|---------|------|
| `create_note` | 新しいメモを作成 (title必須, content任意) |
| `get_note` | IDでメモを取得 |
| `update_note` | メモを更新 (title, content) |
| `delete_note` | メモを削除 |
| `search_notes` | タイトルと内容で検索 |
| `list_notes` | 全メモを一覧表示 (更新日時順) |

## セットアップ

```bash
# 依存関係インストール
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build
```

## 使い方

### 1. ブラウザ設定
- Chrome 146以降 (または Chrome Canary)
- `chrome://flags#webmcp-for-testing` を有効化

### 2. 拡張機能
- [Model Context Tool Inspector](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd) をインストール
- または [MCP-B Extension](https://chromewebstore.google.com/detail/mcp-b/mjmdhihmfpijniehbkedjafljjkhbakk)

### 3. アプリ起動
```bash
npm run dev
```

ブラウザで http://localhost:5173 を開く。

### 4. ツール確認
Model Context Tool Inspector を開くと、登録されたツールが表示される。
AIエージェントからメモの操作が可能。

## 技術スタック

- Vue 3 (Composition API)
- TypeScript
- Vite
- @mcp-b/global (WebMCP polyfill)

## ライセンス

MIT
