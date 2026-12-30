import { Elapsed } from '../../timing'

export default function Loading() {
  return (
    <div className="p-4">
      <div className="text-[1.5rem]">[Navigation] 有 loading.tsx</div>
      <div className="my-2 border-4 border-amber-500 p-2">
        <div>loading.tsx 載入中 ...</div>
        <Elapsed label="載入畫面出現" />
      </div>
    </div>
  )
}
