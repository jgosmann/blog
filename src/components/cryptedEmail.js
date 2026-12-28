import React, { useRef } from "react"
import PropTypes from "prop-types"

import CopyButton from "./copyButton"

const CryptedEmail = ({ name, domain, tld }) => {
  const elem = useRef(null)

  const getEmail = () => {
    return (
      elem.current.getAttribute("data-name") +
      "@" +
      elem.current.getAttribute("data-domain") +
      "." +
      elem.current.getAttribute("data-tld")
    )
  }

  const onClick = () => {
    window.location.href = `mailto:${getEmail()}`
  }

  return (
    <>
      <button
        type="button"
        aria-label="Email address"
        ref={elem}
        onClick={onClick}
        data-name={name}
        data-domain={domain}
        data-tld={tld}
        css={{
          border: "none",
          padding: 0,
          background: "transparent",
          color: "inherit",
          font: "inherit",
          cursor: "pointer",
          marginRight: 4,
          "&:after": {
            content: 'attr(data-name) "@" attr(data-domain) "." attr(data-tld)',
          },
        }}
      ></button>
      <CopyButton getCopyText={getEmail} />
    </>
  )
}

CryptedEmail.propTypes = {
  name: PropTypes.string,
  domain: PropTypes.string,
  tld: PropTypes.string,
}

export default CryptedEmail
