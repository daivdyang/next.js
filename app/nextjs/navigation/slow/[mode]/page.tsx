import { SlowResult } from '../../SlowResult'

export default async function Page({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params

  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Navigation] 沒有 loading.tsx</div>
      <SlowResult mode={mode} />
    </div>
  )
}
