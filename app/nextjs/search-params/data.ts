export const categories = ['水果', '蔬菜', '飲料'] as const

export type Item = { id: number; name: string; category: (typeof categories)[number] }

const names: Record<Item['category'], string[]> = {
  水果: ['蘋果 Apple', '香蕉 Banana', '櫻桃 Cherry', '葡萄 Grape', '芒果 Mango', '柳橙 Orange', '桃子 Peach', '鳳梨 Pineapple'],
  蔬菜: ['高麗菜 Cabbage', '紅蘿蔔 Carrot', '玉米 Corn', '洋蔥 Onion', '馬鈴薯 Potato', '菠菜 Spinach', '番茄 Tomato'],
  飲料: ['蘋果汁 Apple Juice', '咖啡 Coffee', '牛奶 Milk', '柳橙汁 Orange Juice', '紅茶 Black Tea', '綠茶 Green Tea', '水 Water'],
}

const items: Item[] = categories
  .flatMap((category) => names[category].map((name) => ({ name, category })))
  .map((item, index) => ({ id: index + 1, ...item }))

export function filterItems(q: string, category = ''): Item[] {
  const keyword = q.trim().toLowerCase()
  return items.filter((item) =>
    (!category || item.category === category) && item.name.toLowerCase().includes(keyword))
}

/** same filter with a delay, standing in for a database query */
export async function searchItems(q: string, category = '', ms = 600) {
  await new Promise((resolve) => setTimeout(resolve, ms))
  return filterItems(q, category)
}

/** `?q=a&q=b` arrives as an array and a missing param as undefined; keep the first value */
export function firstValue(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? ''
}
