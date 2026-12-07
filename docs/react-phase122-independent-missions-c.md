# 独立再レビュー — RM4〜RM6

この担当はUnit7〜10の修正を行った別担当。2026-12-07 JST、修正後の演習4〜6について、今回の検査パスではassignment/situation/material/deliverablesだけを先に抽出し、以下の答案をファイルへ保存した。次のツール呼出しで参考回答とcriteriaを開いて比較する。監査開始時には旧版の参考回答を含むファイルを読んでいるため、完全なブラインド試験や実初学者テストではない。UI確認はこの工程では行っていない。

## 参考欄を開く前の答案

### RM4 `/react/unit-4/rf-m04/`

A B P Q T。AとBは現在の同期処理で実行される。現在の処理が終わった後にPromiseのP、その中で登録したPromiseのQが動く。次にtimerのTが動く。0msは実時刻を保証しない。

```js
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
async function showBooks() {
  try {
    const value = await getJson("/api/books");
    console.log(value);
  } catch (error) {
    console.error("取得または解析に失敗", error);
  }
}
```

| 入力状況 | HTTP応答 | 失敗段階 |
|---|---|---|
| 500 JSON | あり・ok=false | 自分でHTTPエラーをthrow。本文をJSONとして読む前に拒否 |
| 200 HTML | あり・ok=true | json()がHTMLをJSONとして解析できず失敗 |
| 接続不能 | なし | fetch自体が拒否。HTTP statusを読むresponseはない |

JSONが取得できても期待のオブジェクト構造かどうかの検査はこの関数では行っていない。読み取り専用なので登録の再送判断は含まない。

### RM5 `/react/unit-5/rf-m05/`

独立予想：null拒否、title無し拒否、id=-1拒否、最後の入力だけ受理。title長さ等は設問にないため増やさない。

```ts
type Book = { id: number; title: string };
function parseBook(value: unknown): Book {
  if (value === null || typeof value !== "object") throw new Error("objectが必要");
  if (!("id" in value) || typeof value.id !== "number" ||
      !Number.isSafeInteger(value.id) || value.id <= 0) throw new Error("正の安全な整数idが必要");
  if (!("title" in value) || typeof value.title !== "string") throw new Error("title文字列が必要");
  return { id: value.id, title: value.title };
}
```

asは型検査時の扱いを指定し、値を検査・変換しない。Numberは実際に値を数値へ変換し、変換できなければNaNになる。この契約のidは元からnumberでなければならないので、文字列idを勝手に変換して受理しない。

### RM6 `/react/unit-6/rf-m06/`

配布react-bookshopから始めるコマンド：

```text
cd frontend
npm ci
npm run check
npm run dev
（ブラウザで確認後、Ctrl+Cでdevを停止）
npm test
npm run build
```

package.jsonはコマンドと依存の宣言、lockfileは再現する依存の解決情報、npm ciは既存lockと宣言に従って導入、checkは型検査、devは開発配信、testは設定済み試験、buildは型検査後に配信物作成。

`let count: number = "2";`を作業コピーのsrcに加えると、devの変換だけは型不一致を通す場合がある。checkはnumberへのstring代入を拒否する。このbuildは`tsc --noEmit && vite build`なので前段失敗時はViteの生成へ進まない。devで画面が動くことは型検査合格を意味しない。

VITE_API_BASEはビルド時に配信JSへ埋め込まれる。/api-v2へ変えても、既存distをそのまま配信すれば古い設定のまま。再buildして新しい成果物を配信すると新しい値を使う。VITE_を秘密の保管先にできないのは利用者へ配布されるため。

## 参考欄との比較

答案保存後にanswer/review/criteriaと参考code/expectedを抽出して読んだ。

- RM4：A B P Q T、500のok確認/200HTMLの解析/接続不能のfetch拒否、呼出側catchがすべて一致。参考はdata URLがHTTP500を発生させないことも明記し、実API不要の課題として成立。掲載素材コードを実行して順序を固定期待照合し、掲載getJsonコードを正常data URL/HTML/500/取得拒否で実行して正常1と各catchを確認した。PASS（後三つは代役であり実HTTP試験ではない）。
- RM5：拒否/拒否/拒否/受理、正の安全な整数、title文字列、asとNumberの区別がすべて一致。空文字拒否など未記載の業務条件を答えだけで追加していない。参考コードをTypeScript変換して四入力を実行し同じ結果だった。PASS。
- RM6：既存scriptsのci/check/dev/停止/test/build順、型不一致時のcheck/build停止、古いdistと再buildの設定差が一致。package.jsonのtest=vitest run、build=tsc --noEmit && vite buildを実ファイルで確認。実行を必須にせず読解でも判定できるため成立。コマンド列をこの担当が全て実行したとは主張しない。

三演習とも問題の条件から参考と一致する答案を作成でき、追加の必須修正は発見しなかった。受講者の実理解やUI上の参考欄発見を実証した結果ではない。
