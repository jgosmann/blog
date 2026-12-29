import PropTypes from "prop-types"
import { mainWidth } from "./main"

import { infoPaneWidth, postsPaneMaxWidth } from "./navigation"

const twoPanesMinWidth = postsPaneMaxWidth + mainWidth
const threePanesMinWidth = infoPaneWidth + postsPaneMaxWidth + mainWidth
const breakpointTwoPanes = `@media (min-width: ${twoPanesMinWidth}px)`
const breakpointThreePanes = `@media (min-width: ${threePanesMinWidth}px)`

const PostLayout = ({ children, language }) => (
  <div
    css={{
      marginTop: 32,
      [breakpointTwoPanes]: {
        marginLeft: postsPaneMaxWidth,
        marginTop: 0,
      },
      [breakpointThreePanes]: {
        marginLeft: infoPaneWidth + postsPaneMaxWidth,
      },
    }}
    lang={language}
  >
    {children}
  </div>
)

PostLayout.propTypes = {
  children: PropTypes.node.isRequired,
  language: PropTypes.string,
}

export default PostLayout
