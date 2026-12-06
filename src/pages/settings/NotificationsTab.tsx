import { Select } from '../../components/ui/fields'
import { Switch } from '../../components/ui/Choices'
import {
  NOTIFICATION_EVENTS,
  type Channel,
  type NotificationPrefs,
  type ReportDay,
} from '../../data/settings'
import { SettingsCard, SettingsFooter } from './SettingsParts'
import { useSettingsForm } from './useSettingsForm'

type NotificationsTabProps = {
  saved: NotificationPrefs
  onSave: (prefs: NotificationPrefs) => void
}

const CHANNELS: { id: Channel; label: string }[] = [
  { id: 'email', label: 'Email' },
  { id: 'app', label: 'In the app' },
]

export function NotificationsTab({ saved, onSave }: NotificationsTabProps) {
  const { draft, set, dirty, onSubmit, onReset } = useSettingsForm({
    saved,
    validate: () => ({}),
    order: [],
    onSave,
    message: 'Notification choices saved',
  })

  function toggle(eventId: string, channel: Channel, on: boolean) {
    set('events', {
      ...draft.events,
      [eventId]: { ...draft.events[eventId], [channel]: on },
    })
  }

  return (
    <SettingsCard
      title="Notifications"
      description="Choose what you hear about, and where. These choices are for you only."
    >
      <form noValidate onSubmit={onSubmit}>
        <Switch
          label="Pause all notifications"
          checked={draft.paused}
          onChange={(event) => set('paused', event.target.checked)}
        />

        <div className="relative mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Which messages to send, and where</caption>
            <thead>
              <tr className="border-b border-line text-start text-muted">
                <th scope="col" className="py-2 pe-4 text-start font-medium">
                  Message
                </th>
                {CHANNELS.map(({ id, label }) => (
                  <th key={id} scope="col" className="px-2 py-2 text-center font-medium sm:px-4">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {NOTIFICATION_EVENTS.map((event) => (
                <tr key={event.id} className="border-b border-line last:border-b-0">
                  <th scope="row" className="py-3 pe-4 text-start font-normal">
                    <span className="block font-medium">{event.label}</span>
                    <span className="block text-muted">{event.hint}</span>
                  </th>
                  {CHANNELS.map(({ id, label }) => (
                    <td key={id} className="px-2 py-3 text-center sm:px-4">
                      <input
                        type="checkbox"
                        className="size-5 accent-accent"
                        aria-label={`${event.label}, ${label.toLowerCase()}`}
                        disabled={draft.paused}
                        checked={draft.events[event.id]?.[id] ?? false}
                        onChange={(change) => toggle(event.id, id, change.target.checked)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Select
          label="Send the weekly report on"
          name="reportDay"
          className="mt-6 max-w-xs"
          value={draft.reportDay}
          disabled={draft.paused}
          onChange={(event) => set('reportDay', event.target.value as ReportDay)}
        >
          <option value="Monday">Monday</option>
          <option value="Sunday">Sunday</option>
        </Select>

        <SettingsFooter dirty={dirty} onReset={onReset} />
      </form>
    </SettingsCard>
  )
}
