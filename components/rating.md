# 評価（総合満足度）

**星のマークは使わない。** 評価の数字は **詳細画面だけ** に出す。一覧には出さない（一覧は称号のみ。`badge.md`）。

```html
<p class="flex items-baseline gap-2">
  <span class="text-caption text-ink-60">評価</span><b class="text-body-m font-bold">4.4</b><span class="text-caption text-ink-60">/ 5</span>
</p>
```
- 表示するのは **平均値** だけ。件数は出さない。
- 置き場所は **詳細の店名・住所のすぐ下**（SP・PC共通。称号は店名の横）。
- 大きさは小さく（数字は `text-body-m` まで。`text-number-l` を使わない）。
- 聞くこと: 接客・料金・施設・施術体験などを含めた総合的な満足度（5段階）。
- 評価がない時は **「ー」**（0.0 は出さない）。

## 禁止
- 星のマーク・色のない星を出す。
- 件数を出す。
- 「0.0」を出す（`no-zero-rating`）。
- 「良くなった」と回答した割合から算出する、または、そう読める説明を書く（`no-star-from-recovery`）。
