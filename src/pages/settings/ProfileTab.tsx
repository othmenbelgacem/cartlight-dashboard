import { Avatar } from '../../components/ui/Avatar'
import { Input, Textarea } from '../../components/ui/fields'
import type { Profile } from '../../data/settings'
import { SettingsCard, SettingsFooter } from './SettingsParts'
import { useSettingsForm } from './useSettingsForm'
import { BIO_MAX, PROFILE_ORDER, validateProfile } from './validateSettings'

type ProfileTabProps = { saved: Profile; onSave: (profile: Profile) => void }

export function ProfileTab({ saved, onSave }: ProfileTabProps) {
  const { draft, set, errors, dirty, onSubmit, onReset } = useSettingsForm({
    saved,
    validate: validateProfile,
    order: PROFILE_ORDER,
    onSave,
    message: 'Profile saved',
  })

  return (
    <SettingsCard
      title="Your profile"
      description="This is how your name appears to your team. Your picture is made from your initials."
    >
      <form noValidate onSubmit={onSubmit}>
        <div className="mb-6 flex items-center gap-4">
          <Avatar name={draft.name.trim() || 'New member'} size="lg" />
          <p className="font-display text-lg font-bold">{draft.name.trim() || 'Your name'}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Full name"
            name="name"
            autoComplete="name"
            value={draft.name}
            error={errors.name}
            onChange={(event) => set('name', event.target.value)}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={draft.email}
            error={errors.email}
            onChange={(event) => set('email', event.target.value)}
          />
          <Input
            label="Phone (optional)"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={draft.phone}
            error={errors.phone}
            onChange={(event) => set('phone', event.target.value)}
          />
          <Textarea
            label="About you (optional)"
            name="bio"
            rows={3}
            className="sm:col-span-2"
            hint={`${draft.bio.length} of ${BIO_MAX} characters`}
            value={draft.bio}
            error={errors.bio}
            onChange={(event) => set('bio', event.target.value)}
          />
        </div>
        <SettingsFooter dirty={dirty} onReset={onReset} />
      </form>
    </SettingsCard>
  )
}
