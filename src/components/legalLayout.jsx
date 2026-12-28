import PropTypes from "prop-types"

import BackLink from "./backLink"
import LanguageSwitcher from "./languageSwitcher"

const LegalLayout = ({ pagePath, children, language }) => (
  <div
    css={{
      margin: "0 auto",
      padding: "32px 32px 64px",
      boxSizing: "border-box",
      maxWidth: 600,
    }}
  >
    <nav>
      <ul css={{ listStyleType: "none", padding: 0 }}>
        <li css={{ marginBottom: 4 }}>
          <BackLink />
        </li>
        <li>
          <LanguageSwitcher path={pagePath} />
        </li>
      </ul>
    </nav>
    <main lang={language}>
      {children}
    </main>
  </div>
)

LegalLayout.propTypes = {
  pagePath: PropTypes.string.isRequired,
  children: PropTypes.node,
  language: PropTypes.string,
}

export default LegalLayout
