# 称号バッジ（一葉・二葉・三葉）

食べログの Gold / Silver のように、星とは別に出す称号。**一覧は写真の左上**、**詳細は店名の横**に出す（SP・PC共通）。一覧では、これが唯一の評価（星・数字は出さない）。

## 基準（非表示）
- 身体が良くなった割合（`recommend.md` と同じデータ）が高い店に付ける。**点数・割合は出さない。**
- 段階: **三葉（上位）／二葉／一葉**。基準に届かない店・回答がない店には何も付けない（「ー」も出さない）。
- 星から称号を作らない。逆も同じ。
- 閾値は仮（上位10% / 25% / 50% など。運用時に決める）。

## 見た目
- 形: `h-7 px-2.5 inline-flex items-center gap-1 rounded-pill bg-lime-100 text-caption font-bold text-green-700` ＋ 葉のアイコン（SVG・14px・`green-700`）＋「三葉 2026」（段階＋年度）。絵文字は使わない。
- 位置（詳細）: 店名の右 10px。縦は店名の中央にそろえる。
- 位置（一覧）: 写真の左上から 8px（`absolute left-2 top-2`）。写真の角丸の内側に収める。
- 年度は毎年つけ直す認定のしるし。
- ジャンルのタグ（`bg-lime-100 text-caption`・h30）と区別するため、店名の横に置き、文字を太字・緑にする。
- 称号の説明や点数を画面に書かない。

## 例
```html
<h1 class="flex items-center gap-2.5 text-heading-l font-bold">ひなた整体院
  <span class="h-7 px-2.5 inline-flex items-center gap-1 rounded-pill bg-lime-100 text-caption font-bold text-green-700"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 12C2 6 5 2 12 2C12 9 9 12 2 12Z" fill="currentColor"/></svg>三葉 2026</span></h1>
```

Figma: SP A03 / PC W03 の `Badge/Title`。
