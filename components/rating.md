# 総合満足度（星評価）

**補助的な判断指標。** 接客・料金・施設・施術体験などを含めた、利用者の総合的な満足度（5段階）。定義は `evaluation.md`。

```html
<p class="flex items-center gap-2 text-body-s">
  
  <span class="inline-flex tracking-tighter"><span class="star star-full">★</span><span class="star star-full">★</span><span class="star star-full">★</span><span class="star star-full">★</span><span class="star star-empty">★</span></span>
  <b class="text-body-m font-bold">4.4</b>
  
</p>
```
- 表示するのは **星の平均値** だけ。星の件数は出さない。
- 星の前にラベルは付けない（星と平均の数字だけ）。身体の変化とは、形（星／円グラフ）で区別する。
- 置き場所は **店名・住所のすぐ下**（一覧・詳細・SP・PC共通）。
- 大きさは、身体の変化より小さく（数字は `text-body-m` まで。`text-number-l` を使わない）。
- 星は `star-full`（塗り）・`star-half`（半分）・`star-empty`（空）。色はそれぞれ `text-star`／`text-line`。

## 星の塗り方（食べログと同じ）
平均値を **0.5 刻みで切り捨てた分だけ** 塗る。数字は平均値のまま表示する。

| 平均 | 塗る星 |
|---|---|
| 3.2 | 星3つ |
| 3.5〜3.9 | 星3.5（3つと半分） |
| 4.4 | 星4つ |
| 4.5〜4.9 | 星4.5（4つと半分） |

- 四捨五入しない。半分にするかは「0.5を超えたか」だけで決める。
- 塗る色は `text-star`（オレンジ寄りの黄色）。オレンジ（`orange-500`）は「次に押すボタン」だけなので、星には使わない。

## 評価がない時
```html
<p class="text-body-s"><span class="text-ink-60">ー</span></p>
```
- **0.0 は出さない。** 色をつけない星（`text-line`）を5つ＋「ー」（食べログと同じ）。

## 禁止
- 星の件数がない（`stars-with-count`）。ラベルがない（`rating-labels`）。
- 「良くなった」と回答した割合から星を算出する、または、そう読める説明を書く（`no-star-from-recovery`）。
- 星を、身体の変化より大きく・先に・目立つ色で出す。
- 「星0.0」「0.0」を出す（`no-zero-rating`）。
