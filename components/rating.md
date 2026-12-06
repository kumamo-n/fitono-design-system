# レビューの総合点（総合満足度）

**星のマークは使わない。** 総合点とその内訳は **詳細画面だけ** に出す。一覧には出さない（一覧は称号のみ。`badge.md`）。リングは **総合満足度の点** で、身体の変化ではない。

```html
<div class="flex items-center gap-4">
  <span class="grid size-[72px] shrink-0 place-items-center rounded-full border-[3px] border-green-700"><span class="text-body-m font-bold leading-none">4.4<span class="text-caption font-normal text-ink-60">/5</span></span></span>
  <div><p class="text-caption text-ink-60">レビューの総合点</p>
    <div class="grid grid-cols-2 gap-x-6 gap-y-2 mt-2"> 接客 4.6 ／ 料金 4.2 ／ 施設 4.4 ／ 施術 4.4（ラベル `text-caption text-ink-60`＋点 `text-body-m font-bold`） </div></div>
</div>
```
- 内訳は **接客・料金・施設・施術**（平均。件数は出さない）。SPは右に2×2、PCは「ラベル → リング → 内訳」を1行で。
- 置き場所は **詳細の店名・住所のすぐ下**（称号は店名の横）。
- リングの線は `border-green-700`、中央に総合点＋`/5`。円グラフは使わない。
- 評価がない時は、リングを `border-line` にして中央に「ー」。内訳は出さない。0.0 は出さない。

## 禁止
- 星のマークを出す。件数を出す。「0.0」を出す（`no-zero-rating`）。
- 身体の変化の点をリングに出す（リングは総合満足度だけ）。
- 「良くなった」と回答した割合から算出する、または、そう読める説明を書く（`no-star-from-recovery`）。
