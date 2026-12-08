import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { FormSkeleton } from '../components/ui/PageSkeletons'
import { PageState } from '../components/ui/PageState'
import { Tabs } from '../components/ui/Tabs'
import {
  defaultNotifications,
  defaultProfile,
  defaultStore,
  type NotificationPrefs,
  type Profile,
  type Store,
} from '../data/settings'
import { DEFAULT_PLAN, type PlanId } from '../data/billing'
import { teamMembers, type TeamMember } from '../data/team'
import { usePageState } from '../lib/usePageState'
import { AppearanceTab } from './settings/AppearanceTab'
import { BillingTab } from './settings/BillingTab'
import { NotificationsTab } from './settings/NotificationsTab'
import { ProfileTab } from './settings/ProfileTab'
import { StoreTab } from './settings/StoreTab'
import { TeamTab } from './settings/TeamTab'

export default function Settings() {
  const [params] = useSearchParams()
  const { status, retry } = usePageState()
  // The saved values live here, so they stay when you switch tabs. They reset when the page reloads.
  const [profile, setProfile] = useState<Profile>(defaultProfile)
  const [store, setStore] = useState<Store>(defaultStore)
  const [notifications, setNotifications] = useState<NotificationPrefs>(defaultNotifications)
  const [members, setMembers] = useState<TeamMember[]>(teamMembers)
  const [plan, setPlan] = useState<PlanId>(DEFAULT_PLAN)

  return (
    <section>
      <h1 className="font-display text-4xl font-bold tracking-tight">Settings</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Your profile, your store, your team, your plan and the look of the app. In this demo, saved
        changes stay until you reload the page. Connect your own API to keep them.
      </p>

      <div className="mt-8">
        <PageState
          status={status}
          onRetry={retry}
          skeleton={<FormSkeleton />}
          errorTitle="We could not load your settings"
        >
          <Tabs
            label="Settings sections"
            initialId={params.get('tab') ?? undefined}
            tabs={[
              {
                id: 'profile',
                label: 'Profile',
                content: <ProfileTab saved={profile} onSave={setProfile} />,
              },
              {
                id: 'store',
                label: 'Store',
                content: <StoreTab saved={store} onSave={setStore} />,
              },
              {
                id: 'notifications',
                label: 'Notifications',
                content: <NotificationsTab saved={notifications} onSave={setNotifications} />,
              },
              {
                id: 'team',
                label: 'Team and roles',
                content: <TeamTab members={members} onChange={setMembers} />,
              },
              {
                id: 'billing',
                label: 'Billing',
                content: (
                  <BillingTab plan={plan} onChangePlan={setPlan} memberCount={members.length} />
                ),
              },
              {
                id: 'appearance',
                label: 'Appearance',
                content: <AppearanceTab />,
              },
            ]}
          />
        </PageState>
      </div>
    </section>
  )
}
