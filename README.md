# Knock Space

個人部落格，同時也是 Next.js 功能的練習場。

- `/blog`：技術文章與筆記
- `/nextjs`：Next.js 各項功能的練習頁（Server / Client Component、ISR、Streaming、Server Action、Middleware、錯誤處理、攔截路由、View Transitions、登入與權限等）

## 技術

- [Next.js](https://nextjs.org) 16（App Router）、React 19
- Tailwind CSS 3 與 `@tailwindcss/typography`
- Markdown 轉 HTML：unified、remark-parse、remark-gfm、remark-rehype、rehype-stringify
- 部署：Cloudflare Workers，透過 [OpenNext](https://opennext.js.org/cloudflare)（`@opennextjs/cloudflare`）

## 開始

需要 Node.js 24（見 `.nvmrc`）。

```bash
nvm use
npm ci
npm run dev        # http://localhost:3000
```

| 指令 | 說明 |
|---|---|
| `npm run dev` | 開發伺服器 |
| `npm run build` | Next.js production build |
| `npm run lint` | ESLint（flat config：`eslint.config.mjs`） |
| `npm run preview` | 以 OpenNext 建置，並在本機的 Cloudflare 執行環境（workerd）預覽 |
| `npm run deploy` | 以 OpenNext 建置並部署到 Cloudflare Workers |

### 環境變數

| 變數 | 說明 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 網站的正式網址（例如 `https://example.com`），用於 canonical、Open Graph、`sitemap.xml` 與 `robots.txt`。在 build 時讀取，未設定時為 `http://localhost:3000` |
| `SESSION_SECRET` | `/nextjs/auth` 練習頁的 session 簽章密鑰，至少 32 字元，可用 `openssl rand -base64 32` 產生。在執行時讀取：本機放在 `.env.local`，Cloudflare 設為 Worker 的 Secret。未設定時無法登入，其他頁面不受影響 |

## 撰寫文章

1. 在 `posts/` 新增 Markdown 檔，檔名格式為 `YYYY-MM-DD-NN.md`。內容要以 `# 標題` 開頭（frontmatter 之後），這行會作為文章標題。
2. 在 `app/blog/data.ts` 的 `mdFileList` 加上檔名（由新到舊排列）。
3. 可選：在檔案開頭用 frontmatter 自訂列表摘要，未設定時會自動取第一段正文。

   ```markdown
   ---
   description: 這篇文章的摘要
   ---
   # 文章標題
   ```

注意：文章是從 GitHub 讀取，不是讀本機檔案，所以新文章或修改要 push 到 `main` 後才會出現在網站上。Cloudflare 自動部署的版本固定讀取該次 commit 的文章，由下一次部署更新；其他情況（本機、手動部署）讀取 `main`，並快取 24 小時。

支援 GFM（表格等），HackMD 的圖片尺寸語法（例如 `![](url =250x)`）會被移除，圖片以原尺寸顯示。

## 部署

部署目標是 Cloudflare Workers 上的 Worker `my-nextjs`（設定見 `wrangler.jsonc`）。

**自動部署**：push 到 `main` 時，Cloudflare Workers Builds 會自動建置並部署，設定如下：

| 欄位 | 值 |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Non-production branch deploy command | `npx opennextjs-cloudflare upload` |

並在 Workers Builds 的 build 變數（Build variables）設定 `NEXT_PUBLIC_SITE_URL`。不能只設在 Worker 的執行期變數，因為這些頁面在 build 時就已產生。

**手動部署**（同樣需要先設定 `NEXT_PUBLIC_SITE_URL`）：

```bash
npx wrangler login   # 第一次需要
npm run deploy
```

- 請使用 `npm run deploy`（或上面的 OpenNext 指令），不要直接執行 `wrangler deploy`：預渲染的頁面要經由 `opennextjs-cloudflare deploy` 才會放進 KV 快取。
- 支援 ISR 定時更新（`revalidate`）：快取放在 Workers KV，頁面逾時後由 memory queue 透過 `WORKER_SELF_REFERENCE` 在背景重新產生（`open-next.config.ts`、`wrangler.jsonc`）。
  - KV namespace `my-nextjs-opennext-cache` 已建立，id 寫在 `wrangler.jsonc`，不需要再設定。部署到其他帳號時要重新建立並換掉 id，步驟見[工作紀錄第 15 節](docs/2026-12-30-work-log.md)。
  - KV 寫入後各地不會立即一致，更新後可能要再等約 1 分鐘才看得到。
  - 免費方案每天可寫入 1,000 次，每次部署約用 150 次，所以 `revalidate` 不要設太短，也避免一天內部署太多次。
  - 每次部署會新增一份快取，舊的不會自動刪除，清理方式也在第 15 節。
  - 未設定 tag cache，所以不支援 `revalidateTag` 與 `revalidatePath`。
- 未設定 `IMAGES` binding，`next/image` 會直接回傳原圖。

## 專案結構

```
app/
  blog/            部落格列表與文章頁，文章清單、摘要與 frontmatter 處理
  nextjs/          Next.js 練習：目錄頁與各個練習頁（basic/、isr/ 等，網址為 /nextjs/<名稱>）
  sitemap.ts / robots.ts   產生 /sitemap.xml 與 /robots.txt
  opengraph-image.tsx      預設的 Open Graph 分享圖（文章另有各自的分享圖）
  layout.tsx       根版面（含避免深色模式閃白的主題 script）
components/        共用元件（導覽列、主題切換、Markdown 元件等）
data/              網站名稱與網址、導覽列連結
posts/             文章 Markdown
docs/              工作紀錄：各項修改的原因、測試結果、待辦與練習規劃
middleware.ts      Middleware 練習，作用於 /nextjs/middleware-test，以及 /nextjs/auth 需要登入的頁面
open-next.config.ts / wrangler.jsonc   Cloudflare 部署設定
AGENTS.md          給 AI 程式助理的說明：本專案的注意事項，以及由 next dev 自動維護的 Next.js 提示
CLAUDE.md          讓 Claude Code 讀取 AGENTS.md
```
