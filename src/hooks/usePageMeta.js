import { useEffect } from 'react'

const SITE_NAME = 'United'
const DEFAULT_TITLE = 'United | Dedicated to Change'
const DEFAULT_DESCRIPTION =
  'United is a non-profit charity empowering lives, inspiring hope and creating lasting change for children and communities.'

/** Update (or create) a <meta> tag in the document head. */
function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/**
 * Sets the browser tab title and the description / social tags for a page.
 * Pass no title for the home page to keep the default site title.
 */
function usePageMeta({ title, description = DEFAULT_DESCRIPTION } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
    document.title = fullTitle
    setMeta('property', 'og:title', fullTitle)
    setMeta('name', 'description', description)
    setMeta('property', 'og:description', description)
  }, [title, description])
}

export default usePageMeta
