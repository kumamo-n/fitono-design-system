# Fitono UI を作る時のルール（Claude Code の入口）

整体院マッチングサービス Fitono の UI は、このデザインシステムに従って作る。**値は `tokens.json` が唯一の正**（`src/tokens.css` は自動生成なので触らない）。

## 作業の流れ
1. 作る画面に近い部品の仕様を読む（下の「読む順番」）。
2. HTML（Tailwind CSS 4）を書く。色・文字・余白・角丸・影は、定義したクラスだけ使う。
3. `npm run check` で検査し、エラーが 0 になるまで直す。警告は、理由を書いて残すか、直す。
4. 「AIっぽい」「何か変」と人が言ったら、`rules/rules.json` に禁止ルールを足す（`/ban-pattern`）。

## クイックリファレンス
| 用途 | クラス |
|---|---|
| 画面の背景 / 文字 / 補足 | `bg-ivory` / `text-ink` / `text-ink-60` |
| 枠線・区切り・無効 | `border-line` / `bg-line` |
| 主ボタン（1画面に1つ） | `h-[52px] w-full rounded-pill bg-orange-500 text-white text-button font-bold` |
| 副ボタン | `h-[52px] w-full rounded-pill bg-white border-2 border-line text-ink text-button font-bold` |
| タグ | `h-[30px] px-4 inline-flex items-center rounded-pill bg-lime-100 text-caption` |
| カード | `bg-white rounded-card p-5`（影なし）（SPの一覧は `p-3`） |
| 入力欄（入力できる時だけ。角丸 12、ボタンの丸型と区別） | `rounded-field border border-line bg-white px-5 py-2` |
| 読むだけの情報 | 枠なし。`text-caption text-ink-60`（ラベル）＋`text-body-m font-medium`（値） |
| 選択済み | `bg-lime-100 border-2 border-green-700` |
| レビューの総合点（詳細だけ・星マークなし） | リング（点数に比例した弧。SVG・`stroke-green-700`、下地 `stroke-line`、中央に `4.4`＋`/5`）＋ラベル「レビューの総合点」＋内訳（接客・料金・施設・施術）。一覧には出さない。ない時は弧なしのリング＋「ー」（`rating.md`） |
| 称号（一覧は写真の左上・詳細は店名の横） | 一覧: 写真の左上に **斜めのリボン**（`size-14 overflow-hidden rounded-tl-box` の中で `-rotate-45`、文字は「三葉」だけ）。詳細: 店名の右に `h-7 px-3 rounded-pill text-caption font-bold text-white` のラベル＋`?`（説明シート）。三葉＝`bg-gold`（ゴールドは三葉だけ）、二葉・一葉＝`bg-green-700`。年度・点数は出さない（`badge.md`） |
| 評価がない | 「ー」。0% も 星0.0 も出さない |
| 余白 | SP画面 24 / PC画面 40 / カード 20 / 箱 16 / 行 12。**上下左右は同じ値** |

## 守ること（要点。全文は `rules/rules.json`）
- 純黒・Tailwind標準の色/影/角丸/文字サイズを使わない。色の直書きもしない。
- オレンジは「次に押すボタン」だけ。緑（lime/green）は「良い結果・選択中」の意味。お知らせの背景に使わない。
- 入力できる所だけ枠。読むだけの情報を、入力欄の形にしない。
- 数字・アイコン・表のセルは中央にそろえる。絵文字をアイコンにしない。
- **整列**: 要素は必ず、どこかに合わせる（隣の要素の上端・下端・左端、区切り線、写真の高さ）。数px のずれは作らない。同じ役割のボタンは、同じ高さ・同じ幅・同じ部品にする。
- **星のマークは使わない。** 画面に出す評価は、詳細のレビューの総合点と称号だけ（`components/evaluation.md`）。身体の変化は画面に出さず、おすすめ順と称号にだけ使う（`recommend.md`）。
- 件数は出さない。「有効回答 ○件」も星の件数も、凡例の件数もない。
- 評価がない時は、0% や 星0.0 を出さず「ー」。
- SPのタブは「探す・予約一覧・マイページ」の3つ。タブバーだけ、上に軽い影（`shadow-tabbar`）をつける（影を使ってよい唯一の部品）。PCのヘッダーは「探す」と人のアイコン（予約確認・マイページ・ログアウトはメニューにまとめる）。キャッシュバックの文言は載せない。
- 同じ情報は、SPとPCで同じ順番。変えるのは並べ方と密度だけ。

## 読む順番（タスク別）
- **評価まわり（必ず先に）**: `components/evaluation.md`
- **一覧・検索結果**: `components/card.md` → `badge.md` → `tag.md` → `calendar.md`
- **詳細ページ**: `components/rating.md` → `badge.md` → `field.md`（お店のアピールは表示欄）→ `button.md`
- **予約フォーム・確認**: `components/field.md` → `option.md` → `calendar.md` → `button.md`
- **評価の回答**: `components/option.md` → `button.md`
- **ナビ**: `components/tabbar.md`
- **評価がない・0件・予約がない**: `components/empty.md`

## 迷ったら
- `GOOD-BAD.md` … これまでの修正を「悪い例→良い例→理由」にまとめた早見表。

## コマンド
- `npm run build` … tokens.css とサイトのCSSを生成
- `npm run check [ファイル|フォルダ]` … 禁止ルールの検査（既定は `examples/`）
- `/design-review <html>` … 検査＋人が見るべき点の洗い出し（`.claude/skills/design-review`）
- `/ban-pattern <説明>` … 禁止ルールを追加（`.claude/skills/ban-pattern`）

## 注意
写真は生成画像、数値・名称は架空、キャンセル規定などは仮仕様。
