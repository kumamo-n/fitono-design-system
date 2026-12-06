# 選択肢（ラジオ）

**使う時**: 評価の回答（良くなった／変わらなかった／悪化した）、メニュー選択。1つだけ選ぶ。

```html
<label class="flex items-center gap-3 h-14 px-4 rounded-[18px] bg-lime-100 border-2 border-green-700">
  <input type="radio" name="s" class="sr-only" checked>
  <span class="size-5 rounded-full border-2 border-green-700 grid place-items-center"><span class="size-2.5 rounded-full bg-green-700"></span></span>
  <span class="text-body-m font-medium">良くなった</span>
</label>
```
| 状態 | 背景 | 枠 | ラジオ |
|---|---|---|---|
| 未選択 | `bg-white` | `border-[1.5px] border-line` | `border-2 border-ink-60` の丸 |
| 選択済み | `bg-lime-100` | `border-2 border-green-700` | グリーンの丸＋中の点 |

## 守ること
- 行の高さ 56px、左右の余白は同じ（16px）。**右端に金額などを置く時も、左のラジオと同じ 16px。**
- 評価の回答は、**身体の状態の3択だけ**。部位や悩みは聞かない。
- 悪化を選んでも、行の色は変えない（赤にしない）。
