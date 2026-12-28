import { useEffect, useState } from "react"

const Toc = () => {
  const [items, setItems] = useState([])

  useEffect(() => {
    setItems(
      Array.from(document.querySelectorAll("main h1, main h2, main h3"))
        .filter((heading) => heading.id)
        .map((heading) => ({
          title: heading.textContent,
          url: `#${heading.id}`,
        }))
    )
  }, [])

  if (items.length === 0) return null
  return (
    <ol>
      {items.map((item) => (
        <li key={item.url}>
          <a href={item.url}>{item.title}</a>
        </li>
      ))}
    </ol>
  )
}

export default Toc
