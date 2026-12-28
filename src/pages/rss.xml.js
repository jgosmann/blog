import { getCollection } from "astro:content"
import { postSlug } from "../lib/posts"

export async function GET() {
  const posts = (await getCollection("posts")).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  )
  const items = posts
    .map((post) => {
      const url = `https://blog.jgosmann.de/posts/${postSlug(post.id)}`
      const excerpt = post.data.excerpt || (post.body || "").slice(0, 500)
      return `<item>
  <title><![CDATA[${post.data.title}]]></title>
  <link>${url}</link>
  <guid>${url}</guid>
  <pubDate>${post.data.date.toUTCString()}</pubDate>
  <description><![CDATA[${excerpt}]]></description>
</item>`
    })
    .join("\n")

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Jan's blog</title>
  <link>https://blog.jgosmann.de/</link>
  <description>This page mostly serves as an archive of some of my older blog posts by me. I am rarely adding new posts these days.</description>
${items}
</channel>
</rss>`, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  })
}
