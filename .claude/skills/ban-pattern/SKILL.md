---
name: ban-pattern
description: 「AIっぽい」「何か変」と感じたデザインを、禁止ルールとして rules/rules.json に追加する。
---

# ban-pattern

引数: 直したい見た目の説明（例:「お知らせを緑の帯にしない」）。

## 手順
1. 何が問題か、正しくはどうするかを、1行ずつにまとめる。
2. 検査のしかたを決める。
   - クラスや文言で見つかる → `type: "regex"` と `pattern`。
   - 構造で見分ける → `type: "code"`。`scripts/check.mjs` の `codeChecks` に、同じ id の関数を足す。
3. `rules/rules.json` に追加する。形:
   `{ "id": "kebab-case", "severity": "error|warn", "type": "regex|code", "pattern": "...", "message": "何が問題か", "fix": "どう直すか" }`
4. 直す前の悪い例が、実際に検出されることを `npm run check` で確かめる。
5. `components/*.md` の「禁止」にも、1行足す。
6. `CLAUDE.md` の「守ること」に、要点を足す（長くしない）。

## 注意
- 厳しすぎるルールは、最初は `warn` にする。
