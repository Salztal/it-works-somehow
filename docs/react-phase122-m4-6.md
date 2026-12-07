# RM4〜6 問題条件からの解答作成・照合

2026-12-07 JST。担当はUnit4〜6本文の改修担当。問題条件を抜き出して下記の解答を作成し、その後に参考回答・完了条件と項目単位で照合した。ただし初回の資料調査で既存回答を既に通読しており、このパスを完全な盲検とは呼ばない。別担当へ問題文だけを渡す再レビューを親担当へ依頼した。実際の初学者による理解度テストは実施していない。

## RM4 /react/unit-4/rf-m04/

問題からの回答：同期A、Bを終え、Promise反応P、その中で登録したQ、タイマーTの順。HTTP500は応答取得自体は成功し得るがok=false。200 HTMLはok=trueでもJSON本文解析で失敗。接続不能はHTTP応答を得られず、取得Promiseが拒否される。

```js
async function loadJson(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.log("取得または解析に失敗");
    throw error;
  }
}
```

`return await`によりJSON解析の拒否もこのcatchで扱う。投げ直すので、実行する呼出元でもtry/catchなどの拒否処理が必要。このUnitでは構造化した画面エラー表示は要求しない。

既存参考回答との照合：タイムライン・500/HTML/接続不能の判定は一致。技術的な誤りはない。一方、成果物としてfetch関数を書くことを要求しているのに参考回答は順序と方針だけで、実装の答え合わせが足りない。Medium／解答不足。問題の主文はA/B/P/T、材料はQを加えるため「基本例へQを一つ追加した条件」と明示すると独立課題の混同を防げる。

親への改修案：workshop.reviewに上の関数に相当する具体コードと、三条件それぞれの失敗段階を載せる。実HTTPを実行したと偽らず、HTTP条件は合成応答の読解、data URLは本文解析の実行比較と区別する。

検証：`node scripts/check-react-phase122-u4-6.mjs`でA B P T、A B P Q T、成功/拒否await、JSON/HTMLの解析差を固定期待値へ実行照合。HTTP500と接続不能の実通信をこのスクリプトでは再現していない。

## RM5 /react/unit-5/rf-m05/

問題からの回答：入力はnull、欠損、負数IDを拒否し、正の安全整数IDと文字列titleの最後の入力だけ受理する。仕様はtitleが文字列であることだけなので、文字数条件を解答だけに追加しない。

```ts
type Book = { id: number; title: string };
function parseBook(value: unknown): Book {
  if (typeof value !== "object" || value === null
    || !("id" in value) || typeof value.id !== "number"
    || !Number.isSafeInteger(value.id) || value.id <= 0
    || !("title" in value) || typeof value.title !== "string") {
    throw new Error("書籍の形式が不正");
  }
  return { id: value.id, title: value.title };
}
```

`as number`は値を変更せず型検査器へ主張するだけ。`Number("2")`は実行時に文字列から数値2を作る変換である。ただし`Number("")`は0になるため、変換だけで入力が許可されたとは判断できない。

既存参考回答との照合：四入力の判定と条件は一致。技術的誤りはない。実装を要求しているのに参考回答がAPI名だけで、in/nullチェックから範囲条件を組み込む答え合わせがない。Medium／解答不足。本文depthにNumber.isSafeIntegerの意味を補足済みなので、そのAPIを演習だけで突然要求する前提不足は是正した。

親への改修案：主文でも「本文の構造検査へ正の安全整数の条件を足す」と要求を統一し、折畳みへ上記の完全な検証関数を載せる。title長の追加は別契約の発展であり必須の正答条件にしない。Numberの比較はR5.4で表記と違いを説明するか、演習内で一行定義する。

検証：本文版と配布domain.ts版を独立した六入力で実行し、null・欠損・負数・小数・NaN・正常を照合。本文版は構造だけなので負数を通すことを欠陥とは数えず、演習/配布版の追加条件と分離。配布版の正の安全整数判定が三つの不正数値を拒否することを確認。

## RM6 /react/unit-6/rf-m06/

問題からの回答：展開した配布サンプルのfrontendへ移動し、npm ci、npm run check、npm run lint、npm test、npm run devで開発画面を確認し、Ctrl+Cで停止後npm run buildで配信物を作る。devは起動し続けるので、同じターミナルで次のコマンドへ進むには停止する。別ターミナルで検査してもよい。

```sh
cd frontend
npm ci
npm run check
npm run lint
npm test
npm run dev
# 表示URLを開く。確認後Ctrl+C。
npm run build
```

`const trainingTitle: string = 2;`を作業コピーのsrc/App.tsxのimport群の下へ足すと、checkは型不一致で失敗する。devで表示できることは型検査成功を意味しない。この配布buildはtsc成功を条件にvite buildへ進むため、型エラーが残れば生成へ進まない。練習行を削除して元へ戻す。

VITE_はビルド時に公開JSへ入る設定なので、後でサーバー環境だけを変えても配信済みJSは変わらない。実在の秘密は使わず、公開してよい接続先で確認する。

既存参考回答との照合：lockから再現、dev/checkの区別、VITE_の方針は一致。技術的誤りはない。ただし成果物が「実行する場所とci/check/dev/test/buildの順序」であるのに、参考回答が実際のコマンド列とdev停止を示さない。Medium／解答不足。scriptsの役割は講義で個別回答を追加済み。lint/testの実装手法は後続Unit13であり、ここでは実行するだけでよい。

親への改修案：参考回答へコマンド列、dev停止、意図した型エラーの戻し方、期待成否を載せる。自動npm ciや環境生成を新たに要求せず、既存固定依存を使う検証と学習者が再現する手順を区別する。

検証：package.jsonのscripts・Node要件を実ファイル照合。意図した型代入はTypeScript意味検査でTS2322を確認。ライブHMR・新しい環境変数でのビルド比較はこの担当の検査では未実施。統合実行・ブラウザ結果を別途参照する。

## 一次資料照合

- [MDN async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)：asyncのPromise返却とawait。
- [TypeScript Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)：注釈、optional、union、アサーション。
- [Vite Env Variables and Modes](https://vite.dev/guide/env-and-mode.html)：import.meta.envの公開値とbuild時置換。
- [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)：lockfileによる導入と不一致時の失敗。

確認日2026-12-07。ページを参照しただけで全バージョンを実行したとは数えない。実際の実行範囲はコード照合結果に限定する。
