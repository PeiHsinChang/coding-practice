# Coding Practice

前端、TypeScript 和 Node.js 練習集。每個後端範例獨立安裝套件，根目錄不需要安裝依賴。

## 前端練習

用瀏覽器開啟 HTML 檔案。Promise 和 Map 的執行結果可在開發者工具的 Console 查看。

| 主題 | 範例 |
| --- | --- |
| JavaScript | [Map](javascript/map/map.html) · [修改網頁標題](javascript/dom/test_1.html) · [Promise.allSettled](javascript/promise/promise.html) |
| Canvas | [煙霧動畫](javascript/canvas/08.html) · [四象限座標](html/graphs/4.html) · [單條函數](html/graphs/function-graph.html) · [多條函數](html/graphs/function-graph-multi.html) |
| HTML 與 CSS | [Flexbox](html/flex.html) · [響應式排版](html/rwd.html) · [無障礙](html/accessibility.html) · [所有範例](html/) |
| TypeScript | [基礎型別](typescript/dev/test.ts) · [陣列](typescript/dev/array.ts) · [介面與型別](typescript/dev/types.ts) |

在根目錄使用 Yarn Classic 檢查 TypeScript 練習。

```sh
yarn --cwd typescript install --frozen-lockfile
yarn --cwd typescript tsc --noEmit
```

## React 練習

[待辦清單](react/todo-list/) 使用 React 17 練習新增與刪除項目。進入目錄後執行 `yarn install --frozen-lockfile` 和 `yarn start`。

## 後端練習

進入對應目錄後執行表內指令。

| 目錄 | 安裝與啟動 | 測試方式 |
| --- | --- | --- |
| [Koa + TypeScript](backend/koa/) | `yarn install --frozen-lockfile && yarn dev` | 開啟 http://localhost:3000/ ，建議 Node.js 22.14.0 以上 |
| [Express](backend/express/) | `npm ci && node index.js` | 開啟 http://localhost:4000/test |
| [WebSocket](backend/websocket/) | `npm ci && node server/index.js` | 開啟 [用戶端](backend/websocket/client/index.html)，送出訊息後查看 Console |

Express 的資料庫連線練習獨立執行。設定 PostgreSQL 環境變數 PGHOST、PGPORT、PGDATABASE、PGUSER 和 PGPASSWORD 後，在 backend/express 執行 `node connect.js`。請勿把密碼寫入程式碼。

## 來源對照

| 原專案 | 目前位置 |
| --- | --- |
| vanilla-world | javascript/ |
| my-ts | typescript/ |
| my-css-world | html/ |
| koa-node-server | backend/koa/ |
| todo-list-react | react/todo-list/ |
