import PropTypes from "prop-types"
import { formatPostDate } from "../lib/posts"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCalendarDay,
  faHourglassHalf,
} from "@fortawesome/free-solid-svg-icons"

import FlexList from "./flexList"
import FlagDe from "./flagDe"

const metaCss = {
  fontSize: "0.9em",
  marginBottom: "0.2em",
  marginRight: 16,
}

const PostItem = ({ title, date, minutes, href, language }) => (
  <a
    href={href}
    css={{
      border: "1px solid rgba(0, 0, 0, 0)",
      borderBottom: "1px solid #ccc",
      padding: 16,
      display: "block",
      textDecoration: "none",
      color: "#000",

      "&:hover, &:active": {
        borderRadius: 8,
        boxShadow: "0 0px 2px 0px rgba(0, 0, 0, 0.3)",
      },

      "&:active": {
        boxShadow: "0 0px 0px 0px rgba(0, 0, 0, 0.3)",
        border: "1px solid #ccc",
      },
      "&.activePostItem": {
        backgroundColor: "#444",
        borderRadius: 8,
        color: "#fff",
      },
    }}
    className={
      typeof window !== "undefined" &&
      window.location.pathname.replace(/\/$/, "") === href.replace(/\/$/, "")
        ? "activePostItem"
        : undefined
    }
  >
    <div
      css={{
        fontSize: "1.8em",
        marginBottom: "0.2em",
      }}
      lang={language}
    >
      {title}
    </div>
    <FlexList>
      {language === "de" && (
        <li css={metaCss} title="German post/Deutscher Beitrag">
          <FlagDe />
        </li>
      )}
      <li css={metaCss} title="Date posted">
        <FontAwesomeIcon icon={faCalendarDay} />
        &nbsp;{formatPostDate(date instanceof Date ? date : new Date(date))}
      </li>
      <li css={metaCss} title="Estimated time to read">
        <FontAwesomeIcon icon={faHourglassHalf} />
        &nbsp;{Math.round(minutes)}&nbsp;minute read
      </li>
    </FlexList>
  </a>
)

PostItem.propTypes = {
  date: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]).isRequired,
  href: PropTypes.string.isRequired,
  language: PropTypes.oneOf(["de", "en"]),
  fields: {
    timeToRead: {
      minutes: PropTypes.number.isRequired,
    },
  },
  title: PropTypes.string.isRequired,
}

export default PostItem
