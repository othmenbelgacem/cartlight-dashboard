import { LinkButton } from '../../components/ui/LinkButton'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { StatusPage } from './StatusPage'

export default function Error404() {
  useDocumentTitle('Page not found')
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="This address does not match any page. Check the link, or go back to your shop."
    >
      <LinkButton to="/">Back to overview</LinkButton>
      <LinkButton to="/pages" variant="secondary">
        All pages
      </LinkButton>
    </StatusPage>
  )
}
