import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCaretDown } from "@fortawesome/free-solid-svg-icons"
import React from "react"

export const height = 40

const NavMenuButton = ({ ...props }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  return (
    <button
      type="button"
      aria-label="Toggle navigation"
      aria-expanded={isOpen || false}
      css={{
        border: "none",
        display: "block",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        background: "#fff",
        boxShadow: "0 0px 4px 0px rgba(0, 0, 0, 0.3)",
        textAlign: "center",
        fontSize: 32,
        height: height,
        zIndex: 1,
        cursor: "pointer",
        outline: "none",

        "&:active": {
          boxShadow: "0 0px 1px 0px rgba(0, 0, 0, 0.3)",
        },
      }}
      onClick={() => setIsOpen(!isOpen)}
      {...props}
    >
      <FontAwesomeIcon
        icon={faCaretDown}
        css={{
          transition: "250ms",
          ...(isOpen
            ? {
                transform: "rotate(-180deg)",
              }
            : {}),
        }}
      />
    </button>
  )
}

NavMenuButton.propTypes = {
}

export default NavMenuButton
