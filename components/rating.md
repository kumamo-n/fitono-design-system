# レビューの総合点（総合満足度）

**評価に星マーク（★4.4）は使わない。**（星はゴールドの称号だけ） 総合点とその内訳は **詳細画面だけ** に出す。一覧には出さない（一覧は称号のみ。`badge.md`）。リングは **総合満足度の点** で、身体の変化ではない。

```html
<div class="flex items-center gap-4">
  <span class="relative grid size-[72px] shrink-0 place-items-center"> SVG円2つ（下: `stroke-line`、上: `stroke-green-700`・`stroke-linecap="round"`・`-rotate-90`）＋中央に <span class="text-body-m font-bold">4.4<span class="text-caption">/5</span></span> </span>
  <div><p class="text-caption text-ink-60">レビューの総合点</p>
    <div class="grid grid-cols-2 gap-x-6 gap-y-2 mt-2"> 接客 4.6 ／ 料金 4.2 ／ 施設 4.4 ／ 施術 4.4（ラベル `text-caption text-ink-60`＋点 `text-body-m font-bold`） </div></div>
</div>
```
- 内訳は **接客・料金・施設・施術**（平均。件数は出さない）。SPは右に2×2、PCは「ラベル → リング → 内訳」を1行で。
- 置き場所は **詳細の店名・住所のすぐ下**（称号は店名の横）。
- リングは **点数に比例した弧**（4.4/5 ＝ 88%）。上の端（12時）から時計回り。下地は `stroke-line`、弧は `stroke-green-700`。半径 34.5・線 3 なので、弧の長さは `216.77 × 点数 ÷ 5`（4.4 → `190.76`）。
- 中央の「4.4 /5」は、リングの中心にそろえる（数字と `/5` を1つの塊として縦横中央）。円グラフ（塗りつぶし）は使わない。
- 評価がない時は、下地のリングだけ（弧なし）にして中央に「ー」。内訳は出さない。0.0 は出さない。

## 禁止
- 評価に星マークを出す。件数を出す。「0.0」を出す（`no-zero-rating`）。
- 身体の変化の点をリングに出す（リングは総合満足度だけ）。
- 「良くなった」と回答した割合から算出する、または、そう読める説明を書く（`no-star-from-recovery`）。

## レビューの総合点の並べ方
- リングと右のテキストは近づける（間隔 12px、項目どうし 16px）。右のテキスト全体の高さはリングと同じ 72px にして、リングの中心にそろえる。
