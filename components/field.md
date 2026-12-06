# 入力欄と表示欄

**いちばん間違えやすい部品。入力できるかどうかで、形を変える。**

## 入力欄（入力できる）
```html
<label class="block rounded-field border border-line bg-white px-5 py-2">
  <span class="block text-caption text-ink-60">地域</span>
  <input class="w-full text-body-m font-medium outline-none" value="福岡市">
</label>
```
- 白い背景＋ `border-line` の枠＋ `rounded-field`（12px）。ボタンの丸型とは区別する。ラベルは枠の中の上。
- 複数行は `rounded-box border-[1.5px]`、高さ 96px 以上、プレースホルダは `text-body-s text-ink-60`。
- 対象: 地域・身体の悩み・ご要望（任意）・新規登録の氏名など。

## 表示欄（入力できない）
```html
<dl class="border-b border-line pb-2">
  <dt class="text-caption text-ink-60">氏名</dt>
  <dd class="text-body-m font-medium">田中 太郎</dd>
</dl>
```
- **枠も白い背景もつけない。** ラベル＋値だけ。区切りは下線 `border-b border-line`。
- 左端は、周りの文字と同じ位置（画面の左余白）にそろえる。
- 対象: ログイン情報の氏名・電話番号（自動入力）、予約内容。

## お店のアピール（`Appeal/Card`）
```html
<div class="rounded-box bg-ivory-deep p-4">
  <p class="text-caption text-ink-60">お店のアピール</p>
  <p class="text-body-m font-medium mt-1">腰痛・肩こりの施術が得意です</p>
</div>
```
- 背景は `bg-ivory-deep`（背景のアイボリーより少し濃い色）。**枠なし・影なし**。白ではない（白は入力欄・カード）、緑ではない（緑は「良い結果・選択中」）。
- 余白は 16px、上下左右同じ。角丸は `rounded-box`（16px）。
- ラベルとの間は 4px。本文は2行まで。
- アピールが空の時は、箱ごと出さない。
- SPもPCも同じ部品。変えるのは幅だけ（SP 342px / PC 840px）。Figma では `Appeal/Card`。

## 禁止
- 入力できない情報を、白い丸い枠にする（`readonly-not-input-shaped`）。タップできると勘違いされる。
- モックの入力欄（中身を持たない見本）には、`data-input` を付ける。
