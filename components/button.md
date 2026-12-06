# ボタン

**使う時**: 次に押す操作（予約する、回答を送信）、戻る・閉じる。

| 種類 | クラス | 使い所 |
|---|---|---|
| Primary | `h-[52px] w-full rounded-pill bg-orange-500 text-white text-button font-bold` | 1画面に **1つだけ**。画面下に固定 |
| Secondary | `h-[52px] w-full rounded-pill bg-white border-2 border-line text-ink text-button font-bold` | 戻る・閉じる・キャンセル |
| Disabled | `h-[52px] w-full rounded-pill bg-line text-ink-60 text-button font-bold` + `disabled` | 必須項目が未入力の時（回答未選択の「回答を送信」など） |

## 守ること
- 高さ 52px、角は pill。文字は Button（16px Bold）。
- 画面の左右余白（SP 24）に合わせて、幅いっぱい。
- オレンジを、ボタン以外（帯・バッジ・見出し）に使わない。
- ラベルは動詞で終える（「予約する」「回答を送信」）。

## キャンセル確認（モーダル／ボトムシート）
- 押してほしい操作は「予約をキャンセルする」なので、これを **Primary（オレンジ）**、「戻る」を **Secondary** にする。
- 2つのボタンは同じ高さ・同じ幅。SPは縦に並べて Primary を上、PCは横に並べて Primary を右に置く。
- キャンセル確認は、SPがボトムシート（後ろの画面を暗くして残す）、PCがモーダル。キャンセルが終わった後の「完了」は、モーダルにせず1画面にする。

## 禁止
- 1画面に Primary を2つ置く（`one-primary-per-screen`）。
- 影をつける（`no-default-shadow`）。

## 影と角丸
- **影（ドロップシャドウ）は使わない。** ボタン・カード・入力欄・日付セルとも、区別は色と枠線でつける。
- ボタンは丸型（pill）。入力欄は角丸12（`rounded-field`）。同じ丸さにしない。
- ヘッダーの「ログイン」は小さな副ボタン（高さ40・幅96・文字14 Bold・白地・枠 `line` 2px）。文字を11pxにしない。
