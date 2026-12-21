import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'

function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-28 text-center">
      <p className="text-7xl font-bold text-mint-300 md:text-9xl">404</p>
      <h1 className="mt-4 text-2xl md:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Button href="/" className="mt-8">
        <ArrowLeft className="h-4 w-4" /> Go back home
      </Button>
    </section>
  )
}

export default NotFound
