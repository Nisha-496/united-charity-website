import ComingSoon from '../components/ui/ComingSoon'
import usePageMeta from '../hooks/usePageMeta'

function Blog() {
  usePageMeta({
    title: 'Stories & Updates',
    description: 'Field stories, volunteer diaries and news from United projects.',
  })

  return (
    <ComingSoon
      title="Stories & Updates"
      crumb="Blog"
      description="Field stories, volunteer diaries and news from our projects will appear here."
    />
  )
}

export default Blog
