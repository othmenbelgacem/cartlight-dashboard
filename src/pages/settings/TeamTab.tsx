import { useState, type FormEvent } from 'react'
import { Check, Ellipsis, Minus, UserPlus } from 'lucide-react'
import { firstInvalid, focusField, type FieldErrors } from '../../auth/validate'
import { Avatar } from '../../components/ui/Avatar'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { DropdownMenu, type MenuItem } from '../../components/ui/DropdownMenu'
import { Input, Select } from '../../components/ui/fields'
import { Modal } from '../../components/ui/Overlays'
import { useToast } from '../../components/ui/toast-context'
import { ASSIGNABLE_ROLES, PERMISSIONS, ROLES, type Role, type TeamMember } from '../../data/team'
import { nameFromEmail, validateInvite, type InviteField } from './validateSettings'

const INVITE_FORM = 'invite-form'

// Only used to give new people an id in this demo. A real service would do that for you.
let nextMemberNumber = 100

type InviteFormProps = {
  existingEmails: string[]
  onInvite: (email: string, role: Exclude<Role, 'Owner'>) => void
}

function InviteForm({ existingEmails, onInvite }: InviteFormProps) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Exclude<Role, 'Owner'>>('Editor')
  const [errors, setErrors] = useState<FieldErrors<InviteField>>({})

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateInvite({ email }, existingEmails)
    setErrors(found)
    const first = firstInvalid(found, ['email'])
    if (first) {
      focusField(event.currentTarget, first)
      return
    }
    onInvite(email.trim(), role)
  }

  return (
    <form id={INVITE_FORM} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        We will email an invitation. They can join after they accept it.
      </p>
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="off"
        value={email}
        error={errors.email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Select
        label="Role"
        name="role"
        value={role}
        onChange={(event) => setRole(event.target.value as Exclude<Role, 'Owner'>)}
      >
        {ASSIGNABLE_ROLES.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
    </form>
  )
}

type TeamTabProps = { members: TeamMember[]; onChange: (members: TeamMember[]) => void }

export function TeamTab({ members, onChange }: TeamTabProps) {
  const toast = useToast()
  const [inviting, setInviting] = useState(false)
  const [removing, setRemoving] = useState<TeamMember | null>(null)

  function changeRole(member: TeamMember, role: Role) {
    onChange(members.map((other) => (other.id === member.id ? { ...other, role } : other)))
    toast({ title: `${member.name} is now ${role}` })
  }

  function invite(email: string, role: Exclude<Role, 'Owner'>) {
    nextMemberNumber += 1
    const member: TeamMember = {
      id: `m-${nextMemberNumber}`,
      name: nameFromEmail(email),
      email,
      role,
      status: 'Invited',
      lastActive: null,
    }
    onChange([...members, member])
    setInviting(false)
    toast({ title: `Invitation sent to ${email}` })
  }

  function confirmRemove() {
    if (!removing) return
    onChange(members.filter((member) => member.id !== removing.id))
    toast({ title: `${removing.name} was removed` })
    setRemoving(null)
  }

  function actionsFor(member: TeamMember): MenuItem[] {
    return [
      ...ASSIGNABLE_ROLES.filter((role) => role !== member.role).map((role) => ({
        label: `Make ${role}`,
        onSelect: () => changeRole(member, role),
      })),
      ...(member.status === 'Invited'
        ? [
            {
              label: 'Resend invitation',
              onSelect: () => toast({ title: `Invitation sent again to ${member.email}` }),
            },
          ]
        : []),
      { label: 'Remove from team', danger: true, onSelect: () => setRemoving(member) },
    ]
  }

  const columns: Column<TeamMember>[] = [
    {
      id: 'member',
      header: 'Member',
      sortBy: (member) => member.name,
      cell: (member) => (
        <div className="flex items-center gap-3">
          <Avatar name={member.name} size="sm" />
          <div>
            <div className="font-medium">{member.name}</div>
            <div className="text-muted">{member.email}</div>
          </div>
        </div>
      ),
    },
    {
      id: 'role',
      header: 'Role',
      sortBy: (member) => ROLES.indexOf(member.role),
      cell: (member) => (
        <Badge tone={member.role === 'Owner' ? 'accent' : 'neutral'}>{member.role}</Badge>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      sortBy: (member) => member.status,
      cell: (member) => (
        <Badge tone={member.status === 'Active' ? 'success' : 'info'}>{member.status}</Badge>
      ),
    },
    {
      id: 'lastActive',
      header: 'Last active',
      cell: (member) => member.lastActive ?? 'Not yet',
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: (member) =>
        member.role === 'Owner' ? (
          <span className="text-muted">
            <span aria-hidden="true">—</span>
            <span className="sr-only">The owner cannot be changed</span>
          </span>
        ) : (
          <DropdownMenu
            label={`Actions for ${member.name}`}
            items={actionsFor(member)}
            triggerClassName="px-2.5!"
          >
            <Ellipsis size={16} />
          </DropdownMenu>
        ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold">Team members</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted">
              {members.length} {members.length === 1 ? 'person has' : 'people have'} access to this
              shop. A role decides what each person can do.
            </p>
          </div>
          <Button onClick={() => setInviting(true)}>
            <UserPlus size={16} aria-hidden="true" />
            Invite member
          </Button>
        </div>
        <div className="mt-6">
          <DataTable
            caption="Team members"
            columns={columns}
            rows={members}
            getRowId={(member) => member.id}
            empty={<p className="p-6 text-center text-muted">Nobody here yet.</p>}
          />
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl font-bold">Roles and permissions</h2>
        <p className="mt-1 max-w-2xl text-sm text-muted">What each role can do in this shop.</p>
        <div className="relative mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">What each role can do</caption>
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 pe-2 text-start font-medium sm:pe-4">
                  Permission
                </th>
                {ROLES.map((role) => (
                  <th
                    key={role}
                    scope="col"
                    className="px-1 py-2 text-center text-xs font-medium sm:px-3 sm:text-sm"
                  >
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map((permission) => (
                <tr key={permission.label} className="border-b border-line last:border-b-0">
                  <th scope="row" className="py-3 pe-2 text-start font-normal sm:pe-4">
                    {permission.label}
                  </th>
                  {ROLES.map((role) => {
                    const allowed = permission.roles.includes(role)
                    return (
                      <td key={role} className="px-1 py-3 text-center sm:px-3">
                        {allowed ? (
                          <Check size={18} aria-hidden="true" className="mx-auto text-link" />
                        ) : (
                          <Minus size={18} aria-hidden="true" className="mx-auto text-muted" />
                        )}
                        <span className="sr-only">{allowed ? 'Yes' : 'No'}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={inviting}
        onClose={() => setInviting(false)}
        title="Invite a team member"
        footer={
          <>
            <Button variant="secondary" onClick={() => setInviting(false)}>
              Cancel
            </Button>
            <Button type="submit" form={INVITE_FORM}>
              Send invitation
            </Button>
          </>
        }
      >
        <InviteForm existingEmails={members.map((member) => member.email)} onInvite={invite} />
      </Modal>

      <Modal
        open={removing !== null}
        onClose={() => setRemoving(null)}
        title={`Remove ${removing?.name ?? ''}?`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setRemoving(null)}>
              Keep
            </Button>
            <Button variant="danger" onClick={confirmRemove}>
              Remove
            </Button>
          </>
        }
      >
        <p className="text-sm">
          {removing?.name} will lose access to this shop straight away. You can invite them again
          later.
        </p>
      </Modal>
    </div>
  )
}
