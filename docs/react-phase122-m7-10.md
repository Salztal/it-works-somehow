# Phase 12.2 — RM7〜RM10 個別監査

対象は基準d805d9d。Unit7〜10の25講義、31確認問題、各depth、描画部、配布App/Labsを読んでから、演習の問題欄に書かれた条件だけを使う別パスで解答を組み立てた。監査開始時に参考回答を含むソースを読んでいるため、厳密なブラインド試験や実初学者テストとは主張しない。以下は親担当へ渡す演習修正案であり、このファイル作成時点ではworkshops/courseを直接編集していない。

## RM7 `/react/unit-7/rf-m07/`

技術評価：問題の知識はUnit7までで足りる。教育評価：読み取り専用・空配列・HTML風文字列という三条件の関係は自然。演習評価：解答可能だが、短い参考方針だけでは書いたTSXを直接比べにくい（Low・解答不足）。

問題から組み立てた解答：

```tsx
type Book = { id: number; title: string };
function BookTitle({title}: {title: string}) {
  return <p>{title}</p>;
}
export default function App() {
  const books: Book[] = [{id:1,title:"<b>海</b>"},{id:2,title:"山"}];
  return <section>
    {books.length === 0 ? <p>0件です</p> :
      <ul>{books.map(book =>
        <li key={book.id}><BookTitle title={book.title}/></li>
      )}</ul>}
  </section>;
}
```

独立予想：初期入力では二行、第一行にタグを含む文字列`<b>海</b>`、第二行に山。booksを空配列へ差し替えると0件です。Propsへの代入なし、mapが返すliにID。stateは不要。

参考との照合：空件数、ID、Props、HTMLをテキストとして表示する点は一致。問題文の`BookTitle`の名前と型に対応した完全例を参考回答へ置くと、別の実装でも条件を満たすか判断できる。`key`が子のPropsへ通常渡らない補足も正しい。

修正提案：上記のような完全TSXと二入力の期待を折り畳み参考に追加する。既存の成果物・条件は維持可能。

## RM8 `/react/unit-8/rf-m08/`

技術評価：混在キュー9、ID/添字の保持位置は正しい。教育評価：三つの実験が独立であることとリセットが必要。演習評価：混在キューを「実Reactで照合」と要求するが、既設QueueLabのボタンは置換三回・更新関数三回だけであり、課題の9を出す操作がない（Medium・操作手段不足）。course側の短い課題はkey変更でreset、workshopは反転で保持を比較し、別操作が同じ課題に見える（Medium・仕様不整合）。

問題だけから組み立てた解答：

- 局所変数：初期表示0、二回クリックのログ1/2、画面0。親再描画で局所変数を作り直す。
- state：二回の別クリックで1/2、親再描画でも2。setterが更新を依頼する。
- 初期0の一イベント：5へ置換→6へ計算→9へ置換、よって9。
- ID方式の海へ「読了」→反転：海の横に読了。添字方式を新しく始め同操作：山の横に読了。
- key値自体を1→2へ変える操作は、並べ替えとは異なり別同一性となり初期化される。

参考との照合：理論上の期待は一致するが、workshop reviewに混在9と二方式の最終位置が明示されず、操作上の不足も残る。

修正提案：親担当のruntime所有箇所へ「5→+1→9」ボタンを追加し、リセット後に押す操作を課題へ指定するか、ローカルAppを変える完全手順を示す。courseの短い課題を反転の比較へ合わせる。参考は上記五点を個別対応させる。実験画面へ直接到達できるリンクも必要。

## RM9 `/react/unit-9/rf-m09/`

技術評価：cleanupと古い成功/失敗のguardは正しい。教育評価：計算・取得・開始/終了を別に考える良い組合せ。演習評価：参考方針が短く、逆順結果と全ログ列を自分の答えと照合しにくい（Low・解答不足）。「timerを記録」とするが実EffectLabはsetup/cleanupログのみで、setInterval自体はない。ライフサイクル順の比較には使えるが、実タイマーを観測したとは記録しない。

問題から組み立てた解答：

1. A海→B山を開始、B→Aで成功。guardなしは山の後に海、guardありは山を保持する。Aが遅れて失敗してもguardありは山/errorなし。
2. production：setup海→cleanup海→setup山→cleanup山。
3. devのルートStrict Mode：setup海→cleanup海→setup海→cleanup海→setup山→cleanup山。
4. `const count = books.filter(...).length`のように同renderで計算する。別stateとEffectに複製しない。
5. ignoreとabortは別責務。表示採用の無効化とブラウザの中断要求から、サーバー処理取消は推測しない。

参考との照合：役割分類とguard方針は一致。上記の具体的な完了順・結果・ログがあれば、単に「cleanupが必要」と書くだけでは合格にならない。

修正提案：素材を「実験A：検索競合」「実験B：同期の開始/終了ログ」「実験C：導出件数」へ分ける。実timerを必須にするなら本文Timerをローカル実行する手順を指定する。公開版ではdev実測不能であることも明記する。

## RM10 `/react/unit-10/rf-m10/`

技術評価：controlled入力・0件とerror・直接URLの観点は正しい。教育評価：検索フォームに書籍保存用validateTitleの80文字制約が暗黙に移されている。演習評価：検索仕様として80文字以内を明示しない限り、空白/80/81の判定を一意に解けない。既設CRUDは検索/詳細ルーターを実装しないため、実装の受入試験と設計票も区別が必要（Medium・仕様不整合）。

条件だけから確定できる解答と、確定できない部分を分ける：

- controlled入力は`const [query,setQuery]=useState("")`と`value={query}`/`onChange`で結び、labelで名前を付ける。
- loadingは読込中、ready/[]は0件、ready/海は一覧、errorは理由と再試行。失敗でもqueryを消さない。
- Tabで入力→送信→再試行へ到達し、現在位置が見える。errorは色だけで伝えない。
- /books/1の直接要求と再読込みでも詳細を返す配信条件が必要。ただし配布CRUDにその画面はないので、ここでは設計票である。
- 空白/80/81は検索入力の契約がないと合否未確定。Unit10の保存書名と同じ規則をこの演習でも採用すると明記するなら、空白拒否/80受理/81拒否となる。

参考との照合：state空文字、error復旧、サーバー入口の方針は一致。しかし課題条件の不足は参考回答の推測で埋めてはいけない。

修正提案：独立したA書名検証（trim後1〜80、通常の空白と海を使う）、B取得結果の画面、C詳細URLの設計票に分けるか、検索仕様を明示した模擬画面の設計課題に統一する。ネットワーク失敗から自動再送するPOSTと読み取り検索の再試行を混同しない。初学者に実ルーター導入やSpring実装を新たに要求しない。

## 担当範囲の検証と限界

25講義・31問題を個別に読解し、全問題の意味/選択肢/正解/解説は変更しなかった。手動根拠は`react-phase122-u7-10.tsv`の56対象行に記録。25件のpracticeと個別のpracticeAnswerを対応付けた。20講義の明確な不足を是正し、5講義（component/conditional/handlers/queue/identity）は既存説明が足りるため本文・例を維持し、練習条件と答えへの導線だけを明示した。

- TypeScriptのtranspileModuleで対象講義のTS/TSX断片の構文診断を照合：PASS。型検査とは区別する。
- strictの仮想TypeScriptプログラムで完全なTS/TSX例22件を個別に型検査：PASS。実ファイルは生成せず、React型は配布frontendから解決。初回は二ファイル構成のuseCountを供給しない検査器の不備で失敗し、供給して再実行した。最終例は単一App.tsxへ整理し、補助ファイルなしで22件を再検査した。
- Nodeで不変更新の元書名/新書名/配列と行の参照、reducerの1→2→0、空白/海80/海81、キュー1/3/9を固定期待値で独立計算：PASS。最終の再現用検査`node scripts/check-react-phase122-u7-10.mjs`もPASS：33断片の構文・22完全例のstrict型検査に加え、掲載ソースそのものの追加/変更、reducer、入力境界、置換/混在キューを実行し、既存25問index0とURLをbaseline照合した。更新関数三回の実React動作は別runtime試験へ分離する。
- React公式の[状態の同一性](https://react.dev/learn/preserving-and-resetting-state)、[useEffect](https://react.dev/reference/react/useEffect)、[StrictMode](https://react.dev/reference/react/StrictMode)、[useRef](https://react.dev/reference/react/useRef)を今回確認した。

型検査・独立計算をReactの実描画やブラウザ操作のPASSへ置き換えていない。描画/狭幅/保存互換性/全体回帰は親担当の実行結果と併せて最終判定する。実初学者のユーザーテストは未実施。今回の修正を制作した担当と別担当の再レビューも別工程として必要。
