/**
 * Centers content and applies consistent horizontal padding
 * across all breakpoints. Use `as` to change the rendered tag.
 */
function Container({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`container-x ${className}`}>{children}</Tag>
}

export default Container
