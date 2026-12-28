export type PostSummary = {
  slug: string
  title: string
  date: Date
  language?: "de" | "en"
  minutes: number
}

export function postSlug(id: string): string {
  let slug = id.replace(/\.mdx$/, "")
  if (slug.endsWith("/index")) slug = slug.slice(0, -"/index".length)
  return slug.replace(/^(\d{4})-(\d{2})-(\d{2})-/, "$1/$2/$3/")
}

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

export function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length
  return words / 200
}
