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

| コマンド                | 説明                     |
| ----------------------- | ------------------------ |
| `npm run dev`           | 開発サーバー起動         |
| `npm run build`         | プロダクションビルド     |
| `npm run lint`          | Oxlint によるリント      |
| `npm run lint:fix`      | リント + 自動修正        |
| `npm run format`        | Oxfmt によるフォーマット |
| `npm run format:check`  | フォーマットチェック     |
| `npm run typecheck`     | TypeScript 型チェック    |
| `npm run test`          | Vitest テスト実行        |
| `npm run test:watch`    | テスト（監視モード）     |
| `npm run test:coverage` | カバレッジ付きテスト     |
| `npm run secretlint`    | シークレット検出         |
| `npm run knip`          | 未使用コード検出         |

## Git Hooks (Lefthook)

### pre-commit (直列・高速)

- Oxlint: 変更ファイルのリント
- Oxfmt: 変更ファイルの自動フォーマット（`stage_fixed: true` で再ステージ）
- Secretlint: シークレット検出

### commit-msg

- commitlint: コミットメッセージの検証（Conventional Commits）

### pre-push (並列・包括)

- typecheck: `tsc --noEmit` （glob: `*.{ts,tsx,json}` — 関連変更が無ければ skip）
- test: `vitest run --changed origin/main`（無い環境では全件）
- knip: 未使用コード/依存検出（glob: `*.{ts,tsx,json,html}`）

## CI (GitHub Actions)

`setup` ジョブで `npm ci` + `node_modules` キャッシュを作成し、以降の各 check を並列ジョブで実行。

- **並列 jobs**: Lint / Format Check / Type Check / Test / Secret Lint / Unused Code Check
- **Commit Lint**: PR の base..head 範囲の commit を検証（PR イベント時のみ）
- **Build**: 全 check 通過後に実行

### concurrency

`concurrency.group = workflow + ref` を設定。

- **PR**: `cancel-in-progress: true` で連続 push 時に古い run を自動キャンセル
- **main への push**: キャンセルせず履歴を保持

## Node バージョン

`.nvmrc` で固定（Node 24 — Active LTS）。`nvm use` で切替可能。

## 依存関係の自動更新

[.github/dependabot.yml](.github/dependabot.yml) で **毎週月曜** に npm / github-actions の更新 PR を作成。dev/prod / actions ごとにグループ化し、minor/patch を 1 PR にまとめる。

## ライセンス

[MIT License](LICENSE)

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
