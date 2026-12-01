# React＋TypeScriptとSpring Boot：書籍ノート

公開可能な架空の書籍のみを使用。Reactの実ランタイムでstate更新キュー、key、Effectを操作し、入力・一覧・REST CRUDを学ぶ独立サンプルです。

## 環境と採用版

- Node.js 22.23.4以上（検証機は24.22.3）。npmとJava 17〜25、Maven 3.6.3以上。実測Mavenは3.9.16、Javaは25.0.2。
- React / React DOM 19.3.1、TypeScript 5.9.3、Vite 8.4.0、plugin-react 6.3.0。
- Vitest 5.1.2、Testing Library React 16.3.3、jsdom 31.0.1。正確な依存はfrontend/package.jsonとpackage-lock.json。
- Spring Boot 3.5.16。既存Spring教材の3系とJava 17に合わせた版を採用。最新メジャーを無条件に必須にしない。Spring Securityは依存へ加えていません。
- TypeScript 7系も公開されていますが、検査道具のtypescript-eslintが<6.1を要求するため5.9.3に固定。サイト本体の依存は変更しません。

## 起動と停止

```sh
node basics/values.mjs
cd frontend
npm ci
npm run check
npm run lint
npm test
npm run dev
```

表示された `http://127.0.0.1:5173/` を開きます。別のターミナルで次を実行します。

```sh
cd backend
mvn test
mvn spring-boot:run
```

APIは `http://127.0.0.1:8080/api/books`。Viteの/apiプロキシで同一オリジンの宛先として扱います。停止は両方のターミナルでCtrl+C。サーバー停止でデータは消え、再起動で「海」一冊へ戻ります。ブラウザのリロードでUI実験を初期化できます。各ラボにもリセットがあります。

MavenはApache Maven公式の配布物を使用してください。既にインストール済みならmvnのPATHを通します。実行ファイルの復元やOS保護機能の変更は不要です。

## 確認する操作

1. stateのリセット→値の置換三回は1、再度リセット→更新関数三回は3。
2. key方式を選択→海のメモへ入力→並び反転。ID方式では海へ保持、添字方式では位置へ残る例を観察。
3. Effectを開始→名前変更→取り外し。開発ルートStrict Modeでは初回setup/cleanup/setupを観察。productionと区別。
4. 書名を追加→編集→削除。NetworkでPOST 201、PUT 200、DELETE 204を確認。204をJSON解析しません。
5. 空白を画面から拒否。APIへ直接空白/81文字を送っても400。API停止時は0件表示ではなく失敗を表示。再起動後に再取得できます。

## productionの同梱相当の配信

```sh
cd frontend
npm run build
cd ../backend
mvn spring-boot:run "-Dspring-boot.run.arguments=--spring.web.resources.static-locations=file:../frontend/dist/"
```

`http://127.0.0.1:8080/` を開き、UIと/apiが同じオリジンになることを確認します。Vite previewは静的UI確認用で、開発プロキシに依存するAPI経路を代替しません。productionのStrict Modeには開発時の追加Effect確認がありません。

## 契約と制約

GET /api/booksとGET /api/books/{id}は200のJSON。POSTはtitleを受け201とLocation。PUTはtitleを置換し200。DELETEは204。存在しないIDは404。titleはtrim後1〜80文字。idはサーバー採番です。フロントもunknownから外部値を検査します。

メモリ保存・ループバック専用・認証なしの最小例です。実DB、ページング、楽観的更新、冪等キー、セッション認証とCSRFは実装範囲外。外部公開用の完成アプリではありません。認証は教材Unit 12の別の設計例で学び、CORSやクライアント検証を保護の代替にしません。実サーバーに接続しない公開ラボはURLに `?labs=1` を付けてAPI要求を省略できます。

## 一次資料

[React](https://react.dev/learn)、[TypeScript](https://www.typescriptlang.org/docs/handbook/intro.html)、[Vite](https://vite.dev/guide/)、[Spring Boot 3.5](https://docs.spring.io/spring-boot/3.5/system-requirements.html)、[Spring REST](https://spring.io/guides/gs/rest-service/)、[Spring Security CSRF](https://docs.spring.io/spring-security/reference/6.5/servlet/exploits/csrf.html)、[Testing Library](https://testing-library.com/docs/guiding-principles/)。確認日2026-12-01。
