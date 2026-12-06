# Fitono Design System

整体院マッチングサービス **Fitono** のデザインシステム。Figma の「デザインの土台」と同じ値を、Tailwind CSS 4 のトークンとして管理し、静的 HTML のサイトで見本と使い方を公開します。

> 写真は生成画像、数値・名称は架空です。キャンセル規定などは仮仕様です。

## 中身
| ファイル | 内容 |
|---|---|
| `docs/index.html` | デザインシステムのサイト（色・書体・余白・部品・ルール・禁止例） |
| `tokens.json` | **トークンの唯一の正**（色・書体・余白・角丸・影） |
| `src/tokens.css` | `tokens.json` から自動生成（Tailwind CSS 4 の `@theme`） |
| `CLAUDE.md` | AI（Claude Code）の入口。クイックリファレンスと、タスク別の読む順番 |
| `components/evaluation.md` | 評価指標の定義（画面に出すのは星だけ）｜`components/recommend.md` おすすめ順（非表示） |
| `components/*.md` | 部品ごとの仕様（使う時・クラス・守ること・禁止） |
| `rules/rules.json` | 禁止ルール（機械が検査できる形） |
| `scripts/check.mjs` | 禁止ルールの検査（`npm run check`） |
| `.claude/skills/` | `/design-review`（検査＋人が見る点）、`/ban-pattern`（禁止ルールを足す） |
| `examples/` | デザインシステムだけで作った画面（SP一覧・SP詳細） |
| `DESIGN.md` | 人向けのルール要約 |

## 使い方
```bash
npm install
npm run build     # tokens.css とサイトのCSSを生成
npm run check     # examples/ を禁止ルールで検査（エラーがあると終了コード1）
open docs/index.html
```
`npm run watch` で変更を監視できます。

## 公開（GitHub Pages）
Settings → Pages → Branch を `main` / `/docs` に設定。

## フォント
Zen Maru Gothic（SIL OFL 1.1）。`docs/assets/fonts/` に同梱しています。

## 参考
構成は [Melta UI](https://melta.tsubotax.com/) を参考にしました（静的 HTML + Tailwind CSS 4）。

## 育て方
「AIっぽい」「何か変」と感じたら、`/ban-pattern` で禁止ルールを足します。直す前に、悪い例が `npm run check` で検出されることを確かめます。
「AIっぽさ」や導線の妥当性の最終判断は、人が行います（`/design-review` は一次チェックです）。
