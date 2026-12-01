# Phase 12.1 一次資料との照合

確認日：2026-12-01 JST。既存lockfileと採用版は変更しない。React/DOM 19.3.1、TypeScript 5.9.3、Vite 8.4.0、Spring Boot 3.5.16。Securityは6.5系の設計資料であり実行サンプルへ依存を追加していない。既存Spring編の3.5/6.5系、Controller/Service/Repository、CSRFと認可を分ける方針と照合した。

| 一次資料 | 本文へ反映した判断 | 実行での裏付けと限界 |
|---|---|---|
| [React Render and Commit](https://react.dev/learn/render-and-commit) | renderの計算とDOM commit、ブラウザ描画を区別。再renderはDOM全面置換ではない | 局所変数/stateの実験。内部schedulerを再現したとはしない |
| [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) | setter後も現在のclosureは同じ値。遅延callbackも操作時点の値を読む | 局所変数クリックと親再render、既存queueテスト |
| [Queueing State Updates](https://react.dev/learn/queueing-a-series-of-state-updates) | 置換と更新関数、混在キュー、別々のクリックを区別 | 置換三回1/関数三回3。混在9は本文予測問題 |
| [Stateの保持とreset](https://react.dev/learn/preserving-and-resetting-state) | 親内の位置・型・key、Props変更だけでは初期化しない | ID/添字で入力保持とresetを実測 |
| [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) | 通常Hookは条件/loop/イベント内に置かない | Hooks lint。use APIの例外を一般化しない |
| [Effect同期](https://react.dev/learn/synchronizing-with-effects)、[不要なEffect](https://react.dev/learn/you-might-not-need-an-effect) | 外部同期とイベント/導出計算を分離。cleanupは旧同期を止める | 実Effectでname変更、取り外し、逆順Promiseと古いerrorの無効化 |
| [StrictMode API](https://react.dev/reference/react/StrictMode) | 開発rootの追加検査とproduction、部分適用条件を区別 | dev相当テストとproductionブラウザ。回数だけを原因判定に使わない |
| [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) | unknown/null/プロパティの順に検証。asは値の検証・変換ではない | 追加TS例の型検査と実行出力、既存domainの境界テスト |
| [MDN Spread](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax) | 外側の新配列と要素の共有、変更階層のコピーを区別 | 入れ子とmapの固定出力を実行 |
| [MDN Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) | HTTP/通信/解析/契約を分離。abortは保存取消の証明ではない | Springの実HTTP CRUD、競合は手動Promiseで実HTTPと区別 |
| [Vite server options](https://vite.dev/config/server-options.html)、[preview options](https://vite.dev/config/preview-options.html)、[production build](https://vite.dev/guide/build.html) | preview.proxyが既定でserver.proxyを継承するため、既存の「previewでは動かない」と読める説明を修正。distだけの本番には中継が入らない | Vite buildと両base path。proxy継承は採用Viteのソース設定解決も確認。配信基盤構築は別範囲 |
| [Spring REST guide](https://spring.io/guides/gs/rest-service/) | RestControllerの戻り値とJSON応答をHTMLテンプレートから分離 | 既存BookControllerの実HTTP test |
| [Spring Security 6.5 CSRF](https://docs.spring.io/spring-security/reference/6.5/servlet/exploits/csrf.html) | SPAのtoken取得/送信/認証更新、deferred/BREACH設定の整合を必要とする | 合成403事例と設計演習。実認証/CSRFサンプルは未実装 |
| [Security CORS](https://docs.spring.io/spring-security/reference/6.5/servlet/integrations/cors.html)、[Servlet Architecture](https://docs.spring.io/spring-security/reference/6.5/servlet/architecture.html) | 事前要求を認証前に扱い本体保護を維持。診断図と実Filter順は区別 | Spring編の限定模型との順序差を明記。実Chain/認証構成の検証ではない |
| [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)、[Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies) | origin/site、Cookie送信/JS読取り、事前要求/本体の公開を分離 | 完全な合成要求応答と境界模型。第三者Cookieの実ブラウザ行列は未検証 |

資料リンクだけで教材を代替していない。本文に具体的な入力・観測・失敗比較・判断を置き、一次資料は該当する説明から追えるようにした。公式資料を照合したことと、全環境で実測したことは区別する。
