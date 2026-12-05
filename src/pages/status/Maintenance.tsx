import { useState } from 'react'
import { Countdown } from '../../components/ui/Countdown'
import { LinkButton } from '../../components/ui/LinkButton'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { StatusPage } from './StatusPage'

// In this demo the shop is "back" 90 minutes after the page opens. Replace it with your real time.
const DEMO_DOWNTIME = 90 * 60 * 1000

export default function Maintenance() {
  useDocumentTitle('Maintenance')
  const [backAt] = useState(() => new Date(Date.now() + DEMO_DOWNTIME))

  return (
    <StatusPage
      code="503"
      title="We’ll be right back"
      description="The shop is closed for a short update. Everything will be here when we reopen."
      detail={<Countdown target={backAt} doneLabel="We are back online." />}
    >
      <LinkButton to="/" variant="secondary">
        Back to overview
      </LinkButton>
    </StatusPage>
  )
}
