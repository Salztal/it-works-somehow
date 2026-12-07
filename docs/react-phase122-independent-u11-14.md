# Phase 12.2 独立再レビュー — Unit11〜14

担当はUnit7〜10の本文修正者であり、ここに記録するUnit11〜14の制作・修正は行っていない。2026-12-07 JST、修正後の35講義を順に、本文・コード・期待・理由・practice・答え合わせ・depth・全56確認問題の全選択肢と解説まで読んだ。過去の監査台帳の判定を引き写さず、各コードと条件から結果を組み立てて比較した。初学者を招いた試験ではなく、既習範囲を制限した別担当の机上レビューである。

## 初回の指摘と具体案

| ID・箇所 | 区分・重要度 | 根拠と学習上の影響 | 最小修正案・追跡 |
|---|---|---|---|
| rf-cors 本文/理由 | 前提不足・Medium | 資格情報という語とCSRFとの比較が、Cookie/認証/CSRFを扱う後続講義より前に出る。何を守る仕組みと比較しているか分からない | 資格情報はCookie等の認証に用いる情報、CSRFはCookie等の自動送信を悪用する攻撃でR12.4で詳述、と先に短く定義。親へ報告済み |
| rf-authentication practiceAnswer | 前提不足・Medium | Authorityを未定義のまま403の切分け条件に使う。読者がログ上の何を照合するのか分からない | Authorityは認証した利用者へ与えられた権限、と本文で定義。親へ報告済み |
| rf-optimistic depthのコード前 | 前提不足・Medium | `error instanceof Rejected`のinstanceofとRejectedが未定義。一般の通信エラーも拒否として消してよいか読み取れない | instanceofは指定の種類のエラーかを調べる記法、Rejectedはこの教材アダプター専用の保存前拒否を表すError、とコード前で説明。一般HTTP500/通信失敗と区別。親へ報告済み |
| rf-get-status depthの末尾参照 | 学習導線・Low | 「R14.12で応答喪失を調査」とあるが、主たる対応はR14.15の未確定の仮行・再送判断。R14.12は認証/権限/CSRF/内部例外の切分け | R14.15へ対応させる。親へ報告済み |

上記は初回の修正依頼として保持した履歴である。親担当の反映後、下記の最終再確認で4件を閉じた。問題・選択肢・正解の意味変更は不要だった。

## Unit11 個別評価

URLはすべて`/react/unit-11/{ID}/`。Q0は既存、Q1はPhase12.1追加。以下の全問で正解だけでなく誤答理由もコード/条件と照合した。

| ID | 技術 | 教育・practice/演習品質 | 問題の個別照合 |
|---|---|---|---|
| rf-spring-boundary | HTMLテンプレートとJSON本文変換、メモリMapとstateの境界が正確 | Java抜粋と完全配布物を区別。@/record/List/long/newの説明が同頁にあり、HTML/JSONの三列を答えと照合できる | Q0：RestController等が本文処理。Thymeleaf必須ではない |
| rf-dto-contract | DTOとEntity、採番、未知項目/数値変換の設定依存を区別 | 欠損/空白/81文字/数値を一律400へ断定せず答えが契約と設定を分ける。説明付きJSONのコメントを実JSONと混同させない | Q0：作成IDはこの契約ではサーバー。入力欄では確定しない |
| rf-get-status | HTTPエラーとfetch拒否、0件と障害の区別が正確 | 200[]/401/500に表示と復旧が対応。ただし上記の参照先を要修正 | Q0：500を0件にすると障害を隠す。正常成功表示ではない |
| rf-crud | POST201/PUT200/DELETE204と空本文処理が正確 | RequestInit/stringifyの役割を説明。一件の確定IDを追う練習と起動不能時の読解代替がある | Q0：204のjson解析は不要。Q1：解析失敗を削除失敗とせず本文を読まない。再送/200HTML化は不適切 |
| rf-pagination | offsetによる重複と副キーの限界が正確 | 未実装の設計練習と明記。挿入前後の配列を具体的に比較できる | Q0：sort許可はサーバーでも必要。Q1：挿入後offset2は[2,3]、[3,4]や必ずエラーではない |
| rf-proxy | dev/preview継承/同梱/静的hostの経路が区別される | Request URLと上流宛先を表で対応。distに中継が入る誤解を防ぐ | Q0：このserver.proxyはVite開発サーバーで動作、各ブラウザへは配布されない |
| rf-optimistic | 仮行単位rollback、結果不明、UI抑止と冪等性の境界が正確 | 状態/操作表と別実験の限界は明確。Rejected/instanceof初出を要補足 | Q0：タイムアウトは結果不明。Q1：全体rollbackと即再送は別更新消失/重複登録を起こし得る。Reactの配列更新禁止という理由ではない |

## Unit12 個別評価

URLは`/react/unit-12/{ID}/`。

| ID | 技術 | 教育・practice/演習品質 | 問題の個別照合 |
|---|---|---|---|
| rf-cors | JSON POSTの事前要求と、単純要求の送信後読取拒否を区別 | 資格情報/CSRF初出を要補足。概念模型を実Filter順/実保存試験と混同しない限界と答えがある | Q0：ブラウザへの応答公開の制御。本人確認ではない |
| rf-cookies | same-origin/same-site、includeと属性、HttpOnlyの送信を区別 | 要求→保存属性/blocked理由→応答CORSの観測順と答えが具体的 | Q0：HttpOnlyでも条件次第で送信。Q1：document.cookie不可/Network送信ありは矛盾せず解除不要 |
| rf-authentication | 認証/認可、設定依存401/403/redirect、適用Chainの診断が正確 | Authorityの定義を要補足。statusだけの断定を避ける練習は成立 | Q0：403だけではCSRF/権限等を断定できない |
| rf-csrf | unknown応答検証、計算名header、POSTのok、認証後token更新を明記 | 配布CRUDにはendpointがない設計抜粋と明示。四条件に答えがあり、Security保護解除を正解としない | Q0：POST403ではCSRFトークンと拒否ログが候補、React keyは説明しない |
| rf-security-order | 概念図と厳密なFilter順を明示的に区別。匿名要求のCSRF先行拒否も補足 | OPTIONS/Controller前/Controller後で次の観測が対応。全保護解除へ誘導しない | Q0：公式CORS統合と順序の確認。全API保護解除ではない |

## Unit13 個別評価

URLは`/react/unit-13/{ID}/`。

| ID | 技術 | 教育・practice/演習品質 | 問題の個別照合 |
|---|---|---|---|
| rf-structure | 外部検証→内部モデル変換、実配布api/domain/Appとの担当が正確 | 架空の再配置案と実配布構成を区別。URL/JSON/入力変更の三担当を答え合わせ可能 | Q0：外部JSONはAPI境界で検証。全表示部品へ複製しない |
| rf-unit-test | 実装独立の固定期待と入力/受信の契約分離が正確 | test/expect/toBeを先に説明。80/81/空白に固定期待がある | Q0：期待値の根拠は仕様。実装自身を使う自己一致ではない |
| rf-component-test | Mock/実HTTP/ブラウザ差を区別。Depth.test.tsxの拒否/古い失敗の表示と一致 | render/screen/getByRole/fireEventを先に定義し抜粋と完全配布物を接続 | Q0：Mockだけで実サーバー契約は保証できない。指定応答時の画面は確認できる |
| rf-e2e-lint | 型/lint/局所/React/実HTTP/ブラウザの検出対象と残りを区別 | 代入不一致/仮行残留/深URL404の三例を検査へ割り当て可能 | Q0：lintだけで実APIの登録フローは十分確認できない |
| rf-production | base/資源URL/MIME/同版HTML-assetsとpreviewの限界が正確 | build/preview停止手順、実行不能時の/book-ui/予想に答えがある | Q0：配下配信はbaseと資源URL。表示名ではない |
| rf-hosting | localhostが利用者端末、同梱/分離/公開URL/Cookie境界が正確 | READMEの同梱相当操作と、未検証の分離設計を区別。ヘッダーの目的も簡潔に定義 | Q0：本番ブラウザのlocalhostは利用者端末。開発者APIへ自動接続しない |
| rf-fallback-migration | Document入口とAPI/assetsの404、表示更新と永続化を区別 | 旧新の保持/検証時点の比較と四行の回帰表に答え。200HTMLを成功と扱わない | Q0：API/assetsを除外。Q1：200HTMLへの誤配信はfallback範囲を直す。空配列化/state代用ではない |

## Unit14 個別評価

URLは`/react/unit-14/{ID}/`。各症例で、最初の証拠だけでは原因を確定せず、追加要求→追加証拠→棄却/結論→修正副作用→回帰の順に読めることを確認した。段階開示UIそのものはこの読解工程では未確認。合成記録を実測したインシデントと呼ばない。

| ID | 初期から残す候補・追加証拠による独立判断 | 技術・教育・練習の評価 | 問題の個別照合 |
|---|---|---|---|
| rf-trouble-blank | Document200だけではJS取得/HTML誤配信/render例外が残る。実配置とscript URLの相違がbaseを支持 | URL/status/MIME/Response/Initiator/distを順に見る操作が具体的。真の404と深URLも回帰 | Q0：資源URL/base/配置。Q1：200HTMLのJSならfallback/配信経路。DB/state回数では説明しない |
| rf-trouble-no-update | ハンドラ未到達/直接変更/別state。到達ログ・map元・同参照で直接変更を支持 | ブレークポイントを操作付き定義。固定id2は一回用、連続時の重複を区別 | Q0：参照/変更箇所。Q1：別state更新で見えても直接変更は不正。timeoutではコピーされない |
| rf-trouble-stale | 画面1/ログ0は正常snapshot候補。通信なし・二回目ログ1/画面2と整合 | 障害でない判断を許す。独立リセット・別クリックと同ハンドラ三更新を区別 | Q0：現在ハンドラと次画面。Q1：正常snapshotか確認。DBキャッシュ/awaitで解決しない |
| rf-trouble-double-api | 開発Strict/二重mount/依存/retry。開発setup-cleanup-setupとproduction一回が追加検査を支持 | 回数だけで断定せず、再mount/成功失敗採用を回帰。中断とサーバー取消も分離 | Q0：Initiator/設定/同期順。Q1：production二件はStrictだけで説明せずmount/依存等を調べる |
| rf-trouble-effect-loop | Effect更新/別参照/外部通知。options別参照と新view更新が閉路を作る | 導出ならEffect削除、外部同期なら依存とcleanupという別案を区別。無条件[]にしない | Q0：依存同一性と更新。Q1：[]は必要な変更も失う。毎回再同期する設定ではない |
| rf-trouble-key-swap | API ID/位置key/別行参照。key0のstateが残りラベルだけ山になる | ID/key/state対応が明確。乱数のreset、副作用、先頭削除追加も回帰 | Q0：ID/key/state対応。Q1：乱数で入力resetがあり得る。API保存や安定ID保持を保証しない |
| rf-trouble-race | 要求不一致/順序逆転/キャッシュ。本文はqueryと一致し採用400のAがBを上書き | 成功と失敗の両guard、逆順/順方向/離脱の回帰があり固定sleepを避ける | Q0：要求ID/query/完了/採用。Q1：古い失敗のerror上書きが残る。保存取消とは別 |
| rf-trouble-renders | 正常/重い計算/広すぎるstate。80ms計算と0.1ms Headerなら一覧を優先 | Profilerの操作とproduction差を説明し合成数値の限界を明示。未計測を不具合と断定しない | Q0：時間とDOM差を測る。Q1：性能問題は未確定。全memoや全面DOM更新と同一視しない |
| rf-trouble-cors-block | 許可header/認証エラーCORS欠落/到達不能。OPTIONS許可にcontent-type無し、POST無しで事前拒否 | 204だけで成功とせず単純要求の送信済み変形も扱う。保護維持の修正/拒否origin回帰 | Q0：Origin/method/headers。Q1：許可header不足なら本体通常なし。保存成功/no-corsでJSONは誤り |
| rf-trouble-prod-build | 型/bundle解決/base。tscが先にTS2322で停止、配信未到達 | 工程で分け、asを変換としない。入力境界を直し型/build/HTTPへ戻る | Q0：最初のエラーと対象。Q1：代入元/検証境界。DB/baseは当該停止を説明しない |
| rf-trouble-refresh-404 | 文書入口/API不在/asset相対。Document404かつAPI前なので配信入口 | hash/静的生成/限定fallbackを配信能力で比較、全パスHTML化を避ける | Q0：文書status/配信規則。Q1：入口とルーティング方式。API find/無条件200は誤り |
| rf-trouble-api-status | A cookie無し理由は未確定、B権限不足、Cトークン無し、D内部例外。各requestIdは別要求 | 401/二種403/500を証拠で区別。DB故障断定も避け、安全表示/拒否/正常回帰 | Q0：要求/Cookie/requestIdログ。Q1：MissingCsrfはSPA取得送信更新。INSERT/permitAllでは直らない |
| rf-trouble-post-403 | POST権限/CSRF/別Chain。MissingCsrfとController前を得て初めてCSRF判断 | CookieやGET成功だけの断定を避け、修正後の認可403も回帰 | Q0：token/header/Session/更新。Q1：拒否ログ前はCSRF断定不可。Cookie有無だけで不具合確定しない |
| rf-trouble-cookie-missing | credentials/属性/方針。別origin既定same-originは一つの原因、他条件は未確認 | 保存CookieとJS読取/HTTP送信を分離。include後も属性/方針を確認する | Q0：credentials/属性/blocked。Q1：Domain/Path/Secure/SameSite/期限。HttpOnly/key変更で直さない |
| rf-trouble-db-mismatch | 仮行拒否残留/別API/キャッシュ再起動。保存前400と同宛先GETが拒否残留を支持 | 先行表示は保存証拠でなく、タイムアウトを400と同じにしない。仮行単位と並行成功回帰 | Q0：確定ID/応答/再取得/履歴。Q1：応答喪失は未確定表示と照合。即再登録/画面だけ成功は誤り |
| rf-trouble-migration | 要求なし/検証拒否/別保存先。Network0とsetStateだけなら未実装の永続化 | 旧新の検証/保存/認証/戻る/直接URLを比較。イベント名置換だけにしない | Q0：担当/検証/保持先。Q1：サーバー保存未実装。React永久保証やCORSでDB削除では説明しない |

## 独立計算・実行と限界

RM4の掲載素材コードをそのまま実行しA B P Q Tを固定期待と比較した。掲載getJson参考コードも正常data URL、200HTML、500、取得自体の拒否で実行し、正常1/各失敗catchを確認。RM5の参考TypeScriptを変換して四入力の拒否/拒否/拒否/受理を確認。rf-paginationの掲載URLSearchParamsコードは`/api/books?q=%E6%B5%B7&page=0&size=20&sort=title%2Cid`を出力し、offsetの配列計算は[2,3]となった。いずれもPASS。500/接続不能は決めた代役を渡した局所検査であり実HTTPではない。

配布Depth.test.tsx/README/package.jsonも実際に読み、拒否後book-1の海と山の入力保持、古いA失敗後山/エラーなし、既存npm scriptsと説明の対応を確認した。テストのソースを読んだことをテスト実行PASSへ置き換えていない。

独立レビューで発見した4点以外に、35講義/56問の条件・正解・誤答解説の矛盾は見つからなかった。全56問を新規問題へ変更していないので、過去回答の意味変更は不要。画面での折り畳み発見、保存、狭幅、API/Spring実動作の検証は親担当の別工程で判定する。

## 修正後の最終再確認

親担当による修正後、rf-cors/rf-authentication/rf-get-status/rf-optimisticの本文とdepthを実データから再抽出して読み直した。

- rf-cors：コード前の本文でCookie/資格情報/CSRFの役割を定義し、詳しい防御をR12.4へ接続。後続語を既知扱いする不足は修正済。
- rf-authentication：本文の認証/認可の直後にAuthority=利用者へ与えられた権限があり、practiceAnswerのログ照合へ進める。修正済。
- rf-optimistic：コードより前でinstanceofと、アダプター専用の保存前拒否Rejectedを定義。一般HTTP500や通信失敗と区別する注意もあり、既存のrollback分岐と一致。修正済。
- rf-get-status：参照がR11.7/R14.15へ対応し、結果不明と再送判断の症例へつながる。修正済。

最終集計：35講義のうち初回問題なし31、指摘後修正確認4（Medium3/Low1）、残存0。全56確認問題は意味/選択肢/正解/全誤答解説に要修正なし。RM4〜6も別記録の条件先行答案と参考比較が完了。UI表示/保存/実HTTP/実初学者検証はこの机上独立レビューの合格範囲へ含めない。
