import Link from 'next/link'

export default async function Page() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <ol className="list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li className="mb-2">
            <Link href={'/nextjs/basic'}>Basic</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/lazy-load'}>Lazy Load Client Component</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/parallel-routes'}>Parallel Routes</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/isr/1'}>ISR [Build Time id(1|2|3)]</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/isr/777'}>ISR [Runtime Time id not (1|2|3)]</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/cookie-test'}>Cookie Test</Link>
          </li>
          <li className="mb-2">
            {/* no prefetch: each request through middleware bumps the visit counter */}
            <Link href={'/nextjs/middleware-test'} prefetch={false}>Middleware Test</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/route-streaming'}>Route Streaming</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/vibrate'}>Mobile Vibrate Test</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/error-handling'}>Error Handling</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/search-params'}>Search Params</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/navigation'}>Navigation & Prefetch</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/photos'}>Intercepting Routes (Modal)</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/view-transition'}>View Transitions</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/optimistic'}>Optimistic Update</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/auth'}>Auth</Link>
          </li>
          {/* <li className="mb-2">
            <Link href={'/nextjs/products/A'}>Test StaticParams Page</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/products/A/P1'}>Test StaticParams Page2</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/products/A3'}>Test DynamicParams Page</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/products/E/P4'}>Test DynamicParams Page2</Link>
          </li> */}
          <li className="mb-2 mt-[2000px]">
            <Link href={'/nextjs/server-suspense'} prefetch={false}>Server Component + Suspense</Link>
          </li>
          <li className="mb-2">
            <Link href={'/nextjs/server-action'} prefetch={true}>Server Action(if in viewport will fetch js + rsc)</Link>
          </li>
        </ol>
      </main>
    </div>
  );
}
