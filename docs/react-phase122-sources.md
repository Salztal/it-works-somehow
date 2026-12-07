# Phase 12.2 一次資料と実装の照合

確認日2026-12-07 JST。採用版は配布package/lockfileを維持し、React/React DOM 19.3.1、TypeScript 5.9.3、Vite 8.4.0、Spring Boot 3.5.16。資料の説明と、掲載例・配布実装・実行結果を対応させた。資料を読めたことと実環境を検証したことは別に記録する。

| 対象 | 一次資料 | 照合した内容と実装の証拠 |
|---|---|---|
| rf-comparison / rf-nullish / RM2 | [MDN nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) | ??はnull/undefinedを代替、0/空文字を保持。本文/変形/演習の固定期待値をVMで実行 |
| rf-functions / rf-arrows | [MDN Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) | ブロックと式本体、引数括弧、thisの差を区別。通常関数と省略前アローを同入力で比較、returnなしundefinedも実行 |
| rf-promise / rf-fetch-json / RM4 | [MDN async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)、[MDN Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) | asyncのPromise返却、awaitの後続、HTTP失敗と解析失敗の分離。成功/拒否/500/HTML/取得拒否を固定代役でも照合し、実HTTPと区別 |
| Unit5 / RM5 | [TypeScript Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) | 注釈/union/optional/asの役割。完全6主例の意味型検査、意図した代入不一致2件の拒否、unknown変形と正安全整数を実行 |
| rf-node-npm / rf-package-lock / RM6 | [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) | 既存lockによる導入を新規雛形作成から分離。採用engines/scriptsを配布ファイルで照合。新規依存導入を今回の検証へ含めない |
| rf-use-state / rf-snapshot / rf-queue / RM8 | [React State as a Snapshot](https://react.dev/learn/state-as-a-snapshot)、[React更新キュー](https://react.dev/learn/queueing-a-series-of-state-updates) | 現renderの値と次renderを区別。局所ログ1/2と画面0、置換1/更新3/混在9を実Reactと公開ブラウザで照合 |
| rf-list-key / rf-identity | [React Stateの保持とリセット](https://react.dev/learn/preserving-and-resetting-state) | 型/位置/keyの同一性とProps変更を区別。実KeyLabでIDと添字の反転後の入力保持を確認 |
| rf-effect / rf-dependencies / rf-strict-mode / RM9 | [React Effect](https://react.dev/learn/synchronizing-with-effects)、[React StrictMode](https://react.dev/reference/react/StrictMode)、[不要なEffect](https://react.dev/learn/you-might-not-need-an-effect) | 外部同期/導出/イベント、cleanup、ルート開発追加確認を区別。StrictModeはVitest、productionと逆順成功/失敗は公開実Reactを操作 |
| rf-proxy / RM11 | [Vite Preview Options](https://vite.dev/config/preview-options.html) | preview.proxyの既定はserver.proxyを継承。dev専用という短回答の断定を訂正。静的distに中継機能がないことと、Spring同一origin配信を実HTTPで照合 |
| rf-build-env / RM6 | [Vite Env Variables](https://vite.dev/guide/env-and-mode.html) | VITE_の公開値とbuild時置換。配布import.meta.envの実装と設問条件を照合。新しい実行時設定方式は追加していない |
| rf-csrf / rf-security-order / RM12 / Unit14 | [Spring Security 6.5 CSRF](https://docs.spring.io/spring-security/reference/6.5/servlet/exploits/csrf.html)、[Servlet Architecture](https://docs.spring.io/spring-security/reference/6.5/servlet/architecture.html) | 認証/認可/CSRFの拒否を要求IDとログで分離。token応答のunknown検証とPOST失敗は型/代役検査。認証なし配布CRUDのHTTP成功を認証/CSRF実環境の保証へ含めない |

実機スマートフォン、全ブラウザ、スクリーンリーダー実機、実DB、第三者Cookie/認証構成の実環境行列、業務の冪等API、実受講者の理解度は検証範囲外。各講義の一次資料リンクは既存のsources構造を維持する。
