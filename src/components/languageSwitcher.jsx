import PropTypes from "prop-types"

import FlagDe from "./flagDe"
import FlagSplitEn from "./flagSplitEn"

const LanguageSwitcher = ({ path }) => {
  const m = path.match(/(.*)\/(..)\/?$/)
  const lang = m && m.length > 2 ? m[2] : "en"
  const targetPath =
    lang === "en"
      ? `${path.replace(/\/$/, "")}/de/`
      : path.replace(/\/de\/?$/, "/")

  return (
    <a
      href={targetPath}
      lang={lang === "en" ? "de" : "en"}
    >
      {lang === "en" ? (
        <>
          <FlagDe />
          Deutsche Version
        </>
      ) : (
        <>
          <FlagSplitEn />
          English version
        </>
      )}
    </a>
  )
}

LanguageSwitcher.propTypes = {
  path: PropTypes.string,
}

export default LanguageSwitcher
