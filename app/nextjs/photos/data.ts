export type Photo = { id: string; title: string; description: string; background: string }

// gradients instead of image files, to keep the demo about routing
export const photos: Photo[] = [
  { id: '1', title: '日出', description: '清晨的海平面', background: 'linear-gradient(160deg, #fde68a, #fb923c, #be185d)' },
  { id: '2', title: '海洋', description: '正午的淺灘', background: 'linear-gradient(160deg, #a5f3fc, #0ea5e9, #1e3a8a)' },
  { id: '3', title: '森林', description: '雨後的樹林', background: 'linear-gradient(160deg, #d9f99d, #22c55e, #14532d)' },
  { id: '4', title: '薰衣草', description: '夏天的花田', background: 'linear-gradient(160deg, #f5d0fe, #a855f7, #4c1d95)' },
  { id: '5', title: '沙漠', description: '傍晚的沙丘', background: 'linear-gradient(160deg, #fef3c7, #d97706, #78350f)' },
  { id: '6', title: '夜空', description: '山上的星夜', background: 'linear-gradient(160deg, #94a3b8, #1e293b, #020617)' },
]

export const getPhoto = (id: string) => photos.find((photo) => photo.id === id)
