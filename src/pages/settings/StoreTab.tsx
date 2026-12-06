import { Input, Select, Textarea } from '../../components/ui/fields'
import { TIMEZONES, type Store } from '../../data/settings'
import { SettingsCard, SettingsFooter } from './SettingsParts'
import { useSettingsForm } from './useSettingsForm'
import { ADDRESS_MAX, STORE_ORDER, validateStore } from './validateSettings'

type StoreTabProps = { saved: Store; onSave: (store: Store) => void }

export function StoreTab({ saved, onSave }: StoreTabProps) {
  const { draft, set, errors, dirty, onSubmit, onReset } = useSettingsForm({
    saved,
    validate: validateStore,
    order: STORE_ORDER,
    onSave,
    message: 'Store details saved',
  })

  return (
    <SettingsCard
      title="Store details"
      description="Your customers see these details on receipts and in emails."
    >
      <form noValidate onSubmit={onSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Store name"
            name="name"
            value={draft.name}
            error={errors.name}
            onChange={(event) => set('name', event.target.value)}
          />
          <Input
            label="Support email"
            name="supportEmail"
            type="email"
            value={draft.supportEmail}
            error={errors.supportEmail}
            onChange={(event) => set('supportEmail', event.target.value)}
          />
          <Input
            label="Phone (optional)"
            name="phone"
            type="tel"
            value={draft.phone}
            error={errors.phone}
            onChange={(event) => set('phone', event.target.value)}
          />
          <Select
            label="Time zone"
            name="timezone"
            value={draft.timezone}
            onChange={(event) => set('timezone', event.target.value)}
          >
            {TIMEZONES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          <Textarea
            label="Address (optional)"
            name="address"
            rows={3}
            className="sm:col-span-2"
            hint={`${draft.address.length} of ${ADDRESS_MAX} characters`}
            value={draft.address}
            error={errors.address}
            onChange={(event) => set('address', event.target.value)}
          />
        </div>
        <p className="mt-4 text-sm text-muted">
          Currency: Tunisian dinar (TND). Every price in this demo is shown in TND. To use another
          currency, change <code>src/lib/format.ts</code>.
        </p>
        <SettingsFooter dirty={dirty} onReset={onReset} />
      </form>
    </SettingsCard>
  )
}
