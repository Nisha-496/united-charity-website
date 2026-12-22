import { ChevronRight } from 'lucide-react'
import SmartLink from './SmartLink'

/**
 * Large centered page title with a breadcrumb trail underneath,
 * e.g. "Charity › About". Pass `parent` ({ label, href }) to add a
 * middle level, e.g. "Charity › Campaigns › Clean Water".
 */
function PageHeader({ title, crumb, parent }) {
  return (
    <header className="container-x pt-10 pb-8 text-center md:pt-14 md:pb-10">
      <h1 className="text-4xl md:text-6xl">{title}</h1>
      <nav aria-label="Breadcrumb" className="mt-4">
        <ol className="inline-flex items-center gap-1.5 text-xs text-muted">
          <li>
            <SmartLink href="/" className="transition-colors hover:text-ink">
              Charity
            </SmartLink>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3 w-3" />
          </li>
          {parent && (
            <>
              <li>
                <SmartLink
                  href={parent.href}
                  className="transition-colors hover:text-ink"
                >
                  {parent.label}
                </SmartLink>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3" />
              </li>
            </>
          )}
          <li aria-current="page" className="font-medium text-ink">
            {crumb}
          </li>
        </ol>
      </nav>
    </header>
  )
}

export default PageHeader
