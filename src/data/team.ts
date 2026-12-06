export type Role = 'Owner' | 'Admin' | 'Editor' | 'Viewer'
export type MemberStatus = 'Active' | 'Invited'

export type TeamMember = {
  id: string
  name: string
  email: string
  role: Role
  status: MemberStatus
  /** Plain text such as "Today". Null for someone who has not accepted the invitation yet. */
  lastActive: string | null
}

export const ROLES: Role[] = ['Owner', 'Admin', 'Editor', 'Viewer']

/** The Owner is the person who created the shop, so nobody can be given that role. */
export const ASSIGNABLE_ROLES: Exclude<Role, 'Owner'>[] = ['Admin', 'Editor', 'Viewer']

export const teamMembers: TeamMember[] = [
  {
    id: 'm-1',
    name: 'Othmen Belgacem',
    email: 'othmen@example.com',
    role: 'Owner',
    status: 'Active',
    lastActive: 'Today',
  },
  {
    id: 'm-2',
    name: 'Salma Ben Youssef',
    email: 'salma@example.com',
    role: 'Admin',
    status: 'Active',
    lastActive: 'Today',
  },
  {
    id: 'm-3',
    name: 'Karim Zouari',
    email: 'karim.zouari@example.com',
    role: 'Editor',
    status: 'Active',
    lastActive: 'Yesterday',
  },
  {
    id: 'm-4',
    name: 'Yasmine Hamdi',
    email: 'yasmine@example.com',
    role: 'Viewer',
    status: 'Active',
    lastActive: '3 days ago',
  },
  {
    id: 'm-5',
    name: 'Mehdi Ayari',
    email: 'mehdi.ayari@example.com',
    role: 'Editor',
    status: 'Invited',
    lastActive: null,
  },
]

const EVERYONE: Role[] = ['Owner', 'Admin', 'Editor', 'Viewer']

/** What each role may do. The "Roles and permissions" table is built from this list. */
export const PERMISSIONS: { label: string; roles: Role[] }[] = [
  { label: 'View orders, products and customers', roles: EVERYONE },
  { label: 'View analytics', roles: EVERYONE },
  { label: 'Update orders and edit products', roles: ['Owner', 'Admin', 'Editor'] },
  { label: 'Manage customers', roles: ['Owner', 'Admin'] },
  { label: 'Invite people and change roles', roles: ['Owner', 'Admin'] },
  { label: 'Change store settings', roles: ['Owner', 'Admin'] },
  { label: 'Billing and deleting the store', roles: ['Owner'] },
]
