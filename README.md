# Knock Space

個人部落格，同時也是 Next.js 功能的練習場。

- `/blog`：技術文章與筆記
- `/nextjs`：Next.js 各項功能的練習頁（Server / Client Component、ISR、Streaming、Server Action、Middleware 等）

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

注意：文章在執行時是從 GitHub `main` 分支的 `posts/` 讀取，並快取 24 小時，所以新文章或修改要 push 到 `main` 後才會出現在網站上。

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

- 請使用 `npm run deploy`（或上面的 OpenNext 指令），不要直接執行 `wrangler deploy`：預渲染的頁面要經由 `opennextjs-cloudflare deploy` 才會放進 static assets 快取。
- 快取使用 OpenNext 的 static assets incremental cache（`open-next.config.ts`），不需要額外的 Cloudflare 資源，但屬於唯讀，不支援 ISR revalidate。
- 未設定 `IMAGES` binding，`next/image` 會直接回傳原圖。

## 專案結構

```
app/
  blog/            部落格列表與文章頁，文章清單、摘要與 frontmatter 處理
  nextjs/          Next.js 練習：目錄頁與各個練習頁（basic/、isr/ 等，網址為 /nextjs/<名稱>）
  sitemap.ts / robots.ts   產生 /sitemap.xml 與 /robots.txt
  layout.tsx       根版面（含避免深色模式閃白的主題 script）
components/        共用元件（導覽列、主題切換、Markdown 元件等）
posts/             文章 Markdown
middleware.ts      Middleware 練習，只作用於 /nextjs/middleware-test
open-next.config.ts / wrangler.jsonc   Cloudflare 部署設定
AGENTS.md          由 next dev 自動產生，給 AI 程式助理的 Next.js 提示
```
