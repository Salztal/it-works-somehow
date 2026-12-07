# RM7〜10 独立再レビュー：設問先行の答案

担当audit_integration、2026-12-07。まずcourseからassignment/situation/material/deliverablesのみを表示し、参考回答/完了条件をこの工程では表示せずに以下を作成した。Unit7〜10本文を担当執筆していない別担当の検査。ただし以前の全体ソース閲覧で旧workshopsが視野に入ったことはあり、実際の初学者による盲検試験とは主張しない。以下の「先行答案」を保存した後、別読取でanswer/review/criteriaを照合する。

## RM7 /react/unit-7/rf-m07/ 先行答案

```tsx
type Book = { id: number; title: string };
function BookTitle({title}: {title: string}) {
  return <span>{title}</span>;
}
function BookList({books}: {books: Book[]}) {
  return books.length === 0
    ? <p>書籍は0件です</p>
    : <ul>{books.map(book =>
        <li key={book.id}><BookTitle title={book.title} /></li>
      )}</ul>;
}
```

空配列なら0件。二件配列なら「<b>海</b>」という文字と「山」が表示され、海だけが太字になるHTML解釈はしない。Propsを直接変更しない。同じ本を並べ替えても安定するidを兄弟liのkeyとする。子がidを読む必要がある場合はkeyとは別Propsを渡す。この演習ではstate/Hookは不要。

## RM8 /react/unit-8/rf-m08/ 先行答案

初期化して局所変数+1を二回：局所ログ1→2、表示0。state+1を二回：state表示2。親を再描画すると局所変数は初期0から作り直され、次に局所+1ならログ1、表示0。stateは同じ位置/型/keyなら2を保つ。setterは次のrenderを依頼するが今の関数の変数を変更しない。

独立に初期0へ戻す。同一イベントでcount+1への置換三回ならキューは1→1→1で次1。更新関数三回なら0→1→2→3で次3。混在は初期0→5へ置換→6へ更新→9へ置換で次9。

key実験を方式ごとにリセットし海へ海メモを入力。反転後、ID方式は山の入力空/海の入力海メモ。添字方式は位置0のstateを保つので山の入力海メモ/海の入力空。keyそのものを変えると別の同一性となりリセットする。乱数は解決策にならない。

## RM9 /react/unit-9/rf-m09/ 先行答案

ガードなし：B開始→B成功で山、A成功で海に戻る。B成功後に古いAを失敗させる別試行では、Bを表示していても古いエラーが出る。cleanupで古い要求を無効化し成功/失敗双方を確認する方式なら、古いA成功/失敗後も山とエラーなしを保つ。固定待ち時間で正しい順序を保証しない。

Effect実験をリセットして、開始/海→名前を山へ変更→取り外し。productionの期待ログはsetup海→cleanup海→setup山→cleanup山。開発ルートStrictModeで初回に追加検査が適用されると、最初だけsetup海→cleanup海→setup海が前置される。StrictModeを外して後始末不足を隠さない。設問のtimerと操作対象のEffectラボが同じ実装かは、回答を保存した後で実物を確認する。

表示値は`const visible = books.filter(book => book.title.includes(query)); const count = visible.length;`とrender中に計算し、同じ入力から得られる値を別stateへEffectでコピーしない。これは外部同期ではない。

## RM10 /react/unit-10/rf-m10/ 先行答案

| 入力 | trim後length | 送信 |
|---|---:|---|
| 空白だけ | 0 | 不可、入力を促す |
| 海80個 | 80 | 他の条件を満たせば可 |
| 海81個 | 81 | 不可、80文字以内を示す |

| 状態 | 表示 | 操作 |
|---|---|---|
| idle | 未検索、入力欄 | 有効入力で検索可能 |
| loading | 取得中 | 送信/重複再試行を不可 |
| ready[] | 成功0件 | 条件変更/再検索可能 |
| ready[海] | 結果海 | 条件変更/再検索可能 |
| error | 失敗、入力保持、再試行 | 取得中でなく有効入力なら再試行可能 |

`query`は空文字のstateから始め、`label htmlFor="query"`と`input id="query" value={query} onChange={event=>setQuery(event.target.value)}`を対応。form送信ではpreventDefaultを呼び、trim/length検証後に非同期検索へ進む。エラーはrole=alert、状態はrole=status等で伝え、loading中は送信ボタンを無効にする。再試行も同じ検証/通信経路で行い、失敗時は入力を書き消さない。

Tabで入力欄→送信へ進み、Enter/クリックで検索、失敗時入力を保ち再試行へ到達できる。直接`/books/1`を開く場合はブラウザがDocumentを要求するので、採用ルーターに合う入口HTML/静的文書が返りJSへ到達することを確認する。API/asset404をHTMLで成功化しない。このルーターは配布CRUDにないため設計の受入条件として記録する。

## 参考回答照合

（先行答案保存後に追記する）

先行答案の保存後、courseからanswer/workshop.review/criteriaだけを別取得して比較した結果：

| 演習 | 技術/条件/答案の比較 | 独立結果 |
|---|---|---|
| RM7 | 0件/二行、id key、Props不変、HTML風文字列の通常テキスト表示が先行答案と一致。参考例は配布Appへ置く独立例と分かる | 維持。未習stateを使わず解ける |
| RM8 | 局所ログ1→2/表示0、state2保持、混在9、ID本保持/添字位置保持が一致。課題の実ボタン名も配布Labsに存在する | 維持。先行答案では三置換/三関数も独立に初期化して1/3と比較 |
| RM9 | guard成功/古い失敗の扱い、production/devの順、件数のrender計算は一致。ただしassignment/materialにtimer表記、実物は同期ログのみ | 表記統一を親へ依頼。またA成功試行とA失敗試行の間にリセットが必要。RaceLab.completeはpendingからAを削除するため同じAを二回完了できない。二試行を別々にリセット→B開始→B成功→A成功/失敗と明示する修正を依頼（Medium） |
| RM10 | 三入力/五状態/controlled/label/preventDefault/入力保持/再試行/直接URLの設計は先行答案と一致。idleを本文のloading開始モデルへ無理に含めず別の課題仕様とする | 維持。TSXでも擬似コードでも可、未実装のルーターを実測結果としない |

ブラウザで解答の開閉を確認したという記録ではない。ソースに参考回答があることと、それが実画面で利用可能であることは主担当のブラウザ確認へ分ける。

## RM9 修正後の再照合・クローズ

主担当の修正後にcourseの実データを再取得した。assignmentは「Effectログ実験」、materialは独立三実験A検索/Bログ/C件数へ分離し、タイマー経過時間を観測する課題ではないと明示されている。先行答案のログ予測と一致し、題材名の混同は解消した。

競合のdeliverableは「各モードで、リセット→B開始→B成功→A成功」「別にリセット→B開始→B成功→古いA失敗」「同じAを二回完了させる操作ではない」と変更されている。RaceLabのpending.deleteという実装と整合し、二度目の操作が無反応になる手順上の問題を解消した。参考回答のガード有無と古い失敗の結果も先行答案と一致。RM7〜10の独立再レビューに残る指摘はない。これはソース再読と独立計算による結論で、実画面の開閉確認や実際の初学者理解の保証ではない。
