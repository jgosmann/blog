import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowAltCircleLeft } from "@fortawesome/free-solid-svg-icons"

const BackLink = () => {
  return (
    <a href="/">
      <FontAwesomeIcon
        icon={faArrowAltCircleLeft}
        css={{ color: "#000", marginRight: 4 }}
      />
      Go back to blog
    </a>
  )
}

export default BackLink
