import { Button } from '../../components/ui/Button'
import { LinkButton } from '../../components/ui/LinkButton'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { StatusPage } from './StatusPage'

export default function Error500() {
  useDocumentTitle('Server error')
  return (
    <StatusPage
      code="500"
      title="Something went wrong"
      description="The server had a problem and could not finish your request. It is not your fault. Try again in a moment."
    >
      <Button onClick={() => window.location.reload()}>Reload page</Button>
      <LinkButton to="/" variant="secondary">
        Back to overview
      </LinkButton>
    </StatusPage>
  )
}
