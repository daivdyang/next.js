import { parse } from 'yaml'

/** fields a post can set in its frontmatter, all optional */
export type Frontmatter = {
  /** shown on the blog list instead of the auto-generated summary */
  description?: string
}

/** a YAML block delimited by `---` lines at the very start of the file */
const FRONTMATTER = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/

/**
 * Split a leading YAML frontmatter block from a markdown post.
 *
 * ---
 * description: 文章摘要
 * ---
 * # Title
 *
 * The block is only removed when it is empty or parses to a key/value mapping,
 * so a post that merely starts with a `---` horizontal rule is left untouched.
 */
export function parseFrontmatter(markdown: string, source = 'post'): { data: Frontmatter; content: string } {
  const match = FRONTMATTER.exec(markdown)
  if (!match) return { data: {}, content: markdown }

  const block = match[1] ?? ''
  const content = markdown.slice(match[0].length)
  if (block.trim() === '') return { data: {}, content }

  let raw: unknown
  try {
    raw = parse(block)
  } catch (err) {
    console.warn(`[frontmatter] invalid YAML in ${source}, ignored:`, (err as Error).message)
    return { data: {}, content: markdown }
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { data: {}, content: markdown }
  }

  const data: Frontmatter = {}
  const { description } = raw as Record<string, unknown>
  if (typeof description === 'string' && description.trim() !== '') {
    data.description = description.trim()
  }

  return { data, content }
}
