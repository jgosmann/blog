import type { MarkdownHeading } from "astro"

type TocItem = {
  title: string
  url: string
  depth: number
  items: TocItem[]
}

const Toc = ({ items }: { items: TocItem[] }) => (
  <ol>
    {items.map((item) => (
      <li key={item.url}>
        <a href={item.url}>{item.title}</a>
        {item.items.length > 0 && <Toc items={item.items} />}
      </li>
    ))}
  </ol>
)

export default function createToc(headings: MarkdownHeading[]) {
  const items: TocItem[] = []
  const parents: TocItem[] = []

  for (const heading of headings) {
    const item: TocItem = {
      title: heading.text,
      url: `#${heading.slug}`,
      depth: heading.depth,
      items: [],
    }
    while (parents.length > 0 && parents[parents.length - 1].depth >= item.depth) {
      parents.pop()
    }
    const siblings = parents.length > 0 ? parents[parents.length - 1].items : items
    siblings.push(item)
    parents.push(item)
  }

  return function PostToc() {
    return <Toc items={items} />
  }
}
