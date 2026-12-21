import { ArrowLeft, Hammer } from 'lucide-react'
import PageHeader from './PageHeader'
import Button from './Button'

/**
 * Temporary content for pages that are still in development.
 */
function ComingSoon({ title, crumb, description }) {
  return (
    <>
      <PageHeader title={title} crumb={crumb} />
      <section className="container-x pb-24">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-card bg-mint-100 px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-900 text-mint-300">
            <Hammer className="h-5 w-5" />
          </span>
          <h2 className="mt-5 text-xl md:text-2xl">This page is under construction</h2>
          <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
          <Button href="/" className="mt-6">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Button>
        </div>
      </section>
    </>
  )
}

export default ComingSoon
