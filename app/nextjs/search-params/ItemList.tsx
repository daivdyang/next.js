import type { Item } from './data'

export function ItemList({ items }: { items: Item[] }) {
  if (items.length === 0) {
    return <div className="my-2 border-4 p-2">沒有符合的項目</div>
  }

  return (
    <ul className="my-2 border-4 p-2">
      {items.map(({ id, name, category }) => <li key={id}>{`${name}(${category})`}</li>)}
    </ul>
  )
}
