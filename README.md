# vite-ts-lefthook-sample

Vite + TypeScript + Lefthook による開発環境のサンプルプロジェクト

## 環境構築

```bash
npm install
```

## 開発

```bash
npm run dev
```

## コマンド一覧

| コマンド | 説明 |
|---------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | プロダクションビルド |
| `npm run lint` | Oxlint によるリント |
| `npm run lint:fix` | リント + 自動修正 |
| `npm run format` | Oxfmt によるフォーマット |
| `npm run format:check` | フォーマットチェック |
| `npm run typecheck` | TypeScript 型チェック |
| `npm run test` | Vitest テスト実行 |
| `npm run test:watch` | テスト（監視モード） |
| `npm run test:coverage` | カバレッジ付きテスト |
| `npm run secretlint` | シークレット検出 |
| `npm run knip` | 未使用コード検出 |

## Git Hooks (Lefthook)

### pre-commit
- Oxlint: 変更ファイルのリント
- Oxfmt: フォーマットチェック
- Secretlint: シークレット検出

### commit-msg
- commitlint: コミットメッセージの検証（Conventional Commits）

## CI (GitHub Actions)

- Lint / Format Check / Type Check
- Test
- Secretlint / Knip
- Build

## 技術スタック

- [Vite](https://vite.dev/) - ビルドツール
- [TypeScript](https://www.typescriptlang.org/) - 型付きJavaScript
- [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) - 高速リンター
- [Oxfmt](https://oxc.rs/) - 高速フォーマッター
- [Vitest](https://vitest.dev/) - テストフレームワーク
- [Secretlint](https://github.com/secretlint/secretlint) - シークレット検出
- [commitlint](https://commitlint.js.org/) - コミットメッセージリント
- [Knip](https://knip.dev/) - 未使用コード検出
- [Lefthook](https://github.com/evilmartians/lefthook) - Git hooks管理
