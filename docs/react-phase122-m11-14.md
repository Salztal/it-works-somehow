# Phase 12.2 RM11〜14 設問先行の解答・照合記録

担当：audit_integration。2026-12-07 JST。最初の全ソース読解時に参考回答も視野に入っている。その後、Nodeでassignment/situation/material/deliverablesだけを抽出表示し、以下の独立解答を作成してから参考回答と比較した。**同一担当による別検査パスであり、真の盲検・実際の初学者テストではない。** 修正後は別担当による再レビューを必要とする。

## RM11 /react/unit-11/rf-m11/

設問だけから作成した回答：

1. POST `/api/books` に `{"title":"海"}`。成功は201、JSONの確定idとLocationを記録する。既存の初期データがあるためIDを1と決め打ちしない。そのidがGET一覧200に存在することを確認。PUT `/api/books/{確定id}` に `{"title":"山"}` で200と更新JSON。DELETE同URLは204、本文なしで解析しない。もう一度GETして行がないことを確認。
2. devはブラウザ→`127.0.0.1:5173/api/books`→Vite proxy→`127.0.0.1:8080/api/books`。Spring同梱はブラウザ→`127.0.0.1:8080/`と同origin `/api/books`。本番の静的distそのものにVite proxyはない。
3. 楽観的ラボは通常CRUDとは別。明示拒否では当該tmp行だけを削除し入力/エラーを残す。応答喪失では保存済みか未確定なのでunknownを示し、操作IDで照合するまで再送しない。既存成功行は維持する。Map保存はサーバー再起動で消え、DB永続化や冪等キーの検証ではない。

参考回答との照合：技術的な矛盾なし。既存回答は201/200/204とメモリ/DB/手動Promiseの区別を説明するが、成果物の要求URL/body/Responseの記入例と二経路図がない。「答えがある」ことと「要求成果物全部と比較できる」ことは別なので、上の一件の記録例/経路を参考回答へ追加する提案。難易度はUnit11までで到達可能。起動ができない環境では実通信を未検証と記し、契約の読解答案を代替とするのが適切。

判定：技術=適合、教育=小補足、演習=参考回答不足（Medium、親へ改修依頼）。独立検証=配布api.ts/BookController/READMEを実読。HTTP実行は親の統合検査へ分離。

## RM12 /react/unit-12/rf-m12/

設問だけから作成した回答：A〜Dを別々の合成事例として読む。

| 事例 | 次に見る証拠 | 言えること/まだ言えないこと |
|---|---|---|
| A OPTIONS204・許可header不足 | 要求のAccess-Control-Request-Headersと応答Allow-Headers、POSTの有無 | 204だけでは事前許可の成功でない。不足headerを限定許可して再確認。Cookie/CSRF/認可成功はまだ保証しない |
| B Cookieなし | fetchのcredentials、対象CookieのDomain/Path/期限/Secure/SameSite、blocked理由、認証ログ | 未送信は事実だが、省略credentials/属性/期限/未ログインのどれかは追加証拠なしに確定できない |
| C Cookieあり・CSRFなし403 | 認証主体の有効性、Missing/InvalidCsrfToken拒否ログ、Controller到達 | Cookie存在だけで有効Sessionや原因CSRFを確定しない。ログでCSRF拒否なら取得/送信/認証後の再取得を修正 |
| D Cookie/CSRFあり・Authority不足403 | 適用Chain、認証主体と実Authority、要求規則、AccessDeniedログ | この規則に必要な権限が不足なら正当な拒否。無条件権限付与/permitAllではなく要件とUI表示を確認 |

境界図：ブラウザのcredentials/Cookie属性→要求の資格情報送信、CORS→応答公開/JSON POST事前許可、サーバーSession→認証主体、CSRF→意図しない更新要求の保護、認可→操作権限。これは厳密なFilter順ではない。ログイン/ログアウト後は現在のSession向けトークンを取り直し、欠落/無効/正常と権限不足を別に回帰確認する。

参考回答との照合：CORS/CSRF/認証保護を維持する方針は一致。ただしA〜Dが独立なのか連続なのかを明示せず、参考回答が各ケースへ対応していない。ケース別証拠/未確定条件と上表相当を回答へ追加する提案（Medium）。最小CRUDは認証なしなので、この4件を実通信済みとは扱わない。

判定：技術=不足証拠からの断定をしなければ適合、教育=独立事例を明示、演習=比較答案不足（Medium、親へ改修依頼）。検証=Unit12本文の条件を一つずつ適用した独立判断。

## RM13 /react/unit-13/rf-m13/

設問だけから作成した回答：

- `base=/book-ui/` に合わせ、生成HTML→`/book-ui/assets/index-a1.js`の要求URLを確認する。書籍画面の深い文書URL `/book-ui/books/1` だけに入口HTMLを返す。`/api/books/1` はJSON契約、本当に存在しなければ404。欠損assetも404で、200 HTMLへ隠さない。
- 配信hostがrewriteを提供する場合の設計。提供しないGitHub Pages等ならhash方式や静的生成を候補にする。host未指定なのでrewrite可能とは決めつけず条件分岐した計画でよい。
- tsc=number/string等の型不一致、lint=Hooks位置/依存ルール、単体=書名80/81境界、React=拒否時の仮行/入力保持、実HTTP=POST/PUT/DELETEのstatus/検証、ブラウザ=直接URL/戻る/Tab/文書とasset取得。
- 旧新比較：入力途中の戻る/再表示で何を保持するか仕様を決める。期限切れでは未保存入力を保持して再認証、保存成功後は再取得でも確定値が残る、直接URLで入口を開ける。認証/DB/配信基盤が未構築なら計画と未検証を記す。

参考回答との照合：配信前提を先に確認する条件、HTTPのMIME/本文、未確認範囲を含む既存回答は正しい。自由設計課題なので方式が一つに決まらないこと自体は不具合ではない。ただし検査の割当と旧新比較の具体答案が未提示なので上の例を参考回答へ追加する提案（Low〜Medium）。

判定：技術=適合、教育=適合、演習=比較可能な記入例を補足。検証=U13検査表とAPI/画面/asset経路を独立対応。

## RM14 /react/unit-14/rf-m14/

設問だけから作成した回答：workshopに合わせ白画面とPOST403を選ぶ。

| 項目 | 白画面 | POST403 |
|---|---|---|
| 初期観測 | Document200、root空、JS未確認 | GET200/POST403、拒否ログなし |
| 未確定候補 | JS404/200 HTML/JS実行やrender例外 | CSRF欠落/認可/Session無効/別Chain |
| 区別する追加観測 | NetworkのJS URL/status/MIME/本文、Console最初の例外 | Cookie/CSRF header、認証主体/Authority、拒否ログ、Controller到達 |
| 開示後の根拠 | HTMLが/assetsを要求し、実在は/book-ui/assets。実行前のURL不一致 | MissingCsrfTokenException、Controller未到達ならCSRF拒否。GET成功だけではこの判断不可 |
| 棄却理由 | render例外/API500だけでは誤ったscript URLを説明できない | DB例外はController前拒否を説明できない。認可原因はこの拒否ログの直接原因ではない |
| 修正と副作用 | baseを合わせ同版HTML/assetsを再配信。全assetをHTMLへ置換しない | 正式SPA token取得/送信/認証後更新。CSRF無効化しない |
| 回帰 | 新script URL、全資源のstatus/MIME、入口/深いURL/真の404 | 欠落/無効/正常token、ログイン/ログアウト後、権限不足の別403 |
| 同症状の変形 | JS200でもResponseがHTMLならfallbackを調べる | 有効tokenでもAccessDeniedなら認可を調べる |

参考回答との照合：既存回答は白画面とPOST403の比較原則に整合。しかしassignmentは「16症例から二件選ぶ」、workshopは「白画面とAPI403」と固定し、許される成果物が一致しない。任意二件を解いた読者が不合格になる可能性（High）。どちらかへ統一し、上表のように観測/推測/棄却/回帰が比較できる参考記入例を示す提案。

判定：技術=適合、教育=事実/候補の分離は可能、演習=条件不一致と参考記入例不足（High、親へ改修依頼）。検証=問題だけ抽出後に答案作成、depth-incidentsの証拠を一件ずつ対応して照合。

## 担当内で実施したコード照合

`node scripts/check-react-phase122-u11-14.mjs`：CSRF取得JSONの不正4入力ではPOSTへ進まず拒否、正常取得→指定headerのPOST、POST403を例外とすること、修正版のstrict TypeScript DOM型検査、URLSearchParams日本語/カンマ変換、offset=[2,3]、validateTitleの80/81文字を独立固定期待値と照合してPASS。認証つきSpringの実HTTP試験ではない。初回スクリプトは出力先未作成、次はWindowsパス区切りの仮想CompilerHost照合で失敗し、検査コードのパス正規化後にPASS。教材の失敗を検査除外で隠したものではない。

全35講義と56確認問題の個別記録は `react-phase122-u11-14.tsv`。問題の選択肢順・正解・意味は変更していない。

