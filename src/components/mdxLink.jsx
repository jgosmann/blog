import PropTypes from "prop-types"

const MdxLink = ({ to, href, children, ...props }) => (
  <a href={to || href} {...props}>
    {children}
  </a>
)

MdxLink.propTypes = {
  to: PropTypes.string,
  href: PropTypes.string,
  children: PropTypes.node,
}

export default MdxLink
