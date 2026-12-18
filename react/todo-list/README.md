# React 待辦清單

用 React 19 練習元件狀態、新增和刪除待辦。資料存在瀏覽器記憶體中，重新整理後會回到預設清單。

在這個目錄使用 Node.js 22 和 Yarn Classic 執行：

```sh
yarn install --frozen-lockfile
NODE_OPTIONS=--openssl-legacy-provider yarn start
```

開啟 http://localhost:3000 。執行 `CI=true yarn test --watchAll=false` 驗證新增與刪除，或用 `NODE_OPTIONS=--openssl-legacy-provider yarn build` 建置。
