# React Phase 12：一次資料と採用版

確認日：2026-12-01。仕様ページと公式npmレジストリを確認。コードとlockfileを固定する。

## 採用版

| 対象 | 採用版 | 理由・範囲 |
|---|---|---|
| サイト | Astro 7.4.7 / TypeScript 5.9.3 | 既存構成と依存を維持 |
| React / React DOM | 19.3.1 | 公式Learnの19系と実ランタイムを照合 |
| Vite / plugin-react | 8.4.0 / 6.3.0 | 現行react-ts系の独立環境 |
| TypeScript | 5.9.3 | typescript-eslintの対応範囲<6.1とサイトに整合。公開済み7.0.2を必須にしない |
| Vitest / Testing Library React | 5.1.2 / 16.3.3 | 利用者の操作でReactを検査 |
| jsdom | 31.0.1 | Node 22.23.4/24.22.3と整合するDOMテスト |
| ESLint / typescript-eslint / Hooks | 10.16.0 / 8.74.0 / 7.1.1 | 呼出場所と依存の検査 |
| Playwright | 1.65.1 | 公開画面の独立Chromium検証 |
| Spring Boot | 3.5.16 | 既存Springの3系とJava 17基準に合わせる。最新メジャーは4.2.0 |
| Spring Security資料 | 6.5.11 | 3.5系に対応する認証設計。最小CRUDサンプルの依存には含めない |
| Node / Java / Maven実測 | 24.22.3 / 25.0.2 / 3.9.16 | Nodeは22.23.4以上、Javaは17〜25、Mavenは3.6.3以上 |

React Router 8.5.3とTanStack Queryの公式現行資料も確認したが、選択肢の説明に留め依存は追加しない。導入理由・キャッシュ鮮度・URL配信・学習コストを扱う。

## 仕様と根拠の対応

- **web**：[MDN Webの学習](https://developer.mozilla.org/en-US/docs/Learn_web_development) — HTML・CSS・ブラウザ・アクセシビリティ。
- **js**：[MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) — 値・関数・集合・モジュール。
- **async**：[MDN Promiseの利用](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises) — Promiseと非同期の順序。
- **fetch**：[MDN Fetch APIの利用](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) — HTTPエラー・JSON・中断。
- **ts**：[TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — 基本型・narrowing・generics・unknown。
- **vite**：[Vite Guide](https://vite.dev/guide/) — react-tsテンプレート・Node要件・開発サーバー。
- **env**：[Vite Env Variables and Modes](https://vite.dev/guide/env-and-mode.html) — 公開されるVITE_値・ビルド時置換。
- **react**：[React Learn](https://react.dev/learn) — JSX・コンポーネント・Props。
- **state**：[React Stateの更新キュー](https://react.dev/learn/queueing-a-series-of-state-updates) — スナップショット・置換と更新関数・バッチ。
- **identity**：[React Stateの保持とリセット](https://react.dev/learn/preserving-and-resetting-state) — ツリー位置・型・keyによる同一性。
- **effect**：[React Effectによる同期](https://react.dev/learn/synchronizing-with-effects) — 依存・cleanup・開発時Strict Mode。
- **rules**：[React Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) — 通常のHooksの呼出場所。use APIの例外を一般化しない。
- **noEffect**：[React Effectが不要な場合](https://react.dev/learn/you-might-not-need-an-effect) — 導出値とイベント処理。
- **spring**：[Spring RESTサービスの作成](https://spring.io/guides/gs/rest-service/) — Javaのrecord・RestController・JSON。
- **cors**：[MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) — 同一オリジン・プリフライト・資格情報。
- **csrf**：[Spring Security 6.5 CSRF](https://docs.spring.io/spring-security/reference/6.5/servlet/exploits/csrf.html) — セッション認証・トークン・SPAの更新。
- **securityCors**：[Spring Security 6.5 CORS](https://docs.spring.io/spring-security/reference/6.5/servlet/integrations/cors.html) — 認証より前のプリフライト処理。
- **testing**：[Testing Libraryの基本原則](https://testing-library.com/docs/guiding-principles/) — 利用者の操作による確認。
- **vitest**：[Vitest Guide](https://vitest.dev/guide/) — 独立サンプルのテスト環境。
- **deploy**：[Vite Building for Production](https://vite.dev/guide/build.html) — 静的bundle・base・配信。
- **router**：[React Router Declarative Installation](https://reactrouter.com/start/declarative/installation) — 任意導入のルーティング。
- **query**：[TanStack Query Overview](https://tanstack.com/query/latest/docs/framework/react/overview) — 任意導入のサーバー状態管理。

## 出所と安全な実行

依存は公式npmレジストリとMaven Central。npm install/ciは導入スクリプトを無効にし、必要なビルド・テストを明示して実行した。Playwright Chromiumは公式cdn.playwright.devの配布。実行したことだけで安全性を断定しない。EXE生成・Defender復元・除外・保護設定変更は行っていない。サンプル配布は許可したテキストソースとlockfileだけで、node_modules/target/dist/秘密設定を除外する。
