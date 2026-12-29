import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import { visit, EXIT } from 'unist-util-visit'
import { toString } from 'mdast-util-to-string'
import type { Paragraph, PhrasingContent } from 'mdast'

/** paragraphs shorter than this are labels like "Step:" or "**Objective**", not prose */
const MIN_LENGTH = 10
const MAX_LENGTH = 120

const parser = unified().use(remarkParse).use(remarkGfm)

/** a paragraph made only of links / images, e.g. "[Reference Link](...)" or "![cover](...)" */
function isLinkOrImageOnly(node: Paragraph) {
  return node.children.every((child: PhrasingContent) =>
    child.type === 'link' ||
    child.type === 'image' ||
    child.type === 'break' ||
    (child.type === 'text' && child.value.trim() === '')
  )
}

function truncate(text: string, max: number) {
  // split by code point so emoji / surrogate pairs are not cut in half
  const chars = Array.from(text)
  return chars.length <= max ? text : chars.slice(0, max).join('') + '…'
}

/**
 * Build a plain-text summary from the first prose paragraph of a markdown post,
 * skipping headings, horizontal rules, images, code, link-only lines, [TOC] and short labels.
 * Returns an empty string when no suitable paragraph exists.
 */
export function getSummary(markdown: string, max = MAX_LENGTH) {
  const tree = parser.parse(markdown)
  let summary = ''

  visit(tree, 'paragraph', (node: Paragraph) => {
    if (isLinkOrImageOnly(node)) return

    // hard line breaks have no text of their own, keep a space so lines don't run together
    const text = node.children
      .map(child => child.type === 'break' ? ' ' : toString(child, { includeImageAlt: false }))
      .join('')
      .replace(/\s+/g, ' ')
      .trim()
    if (/^\[TOC\]$/i.test(text) || Array.from(text).length < MIN_LENGTH) return

    summary = truncate(text, max)
    return EXIT
  })

  return summary
}
