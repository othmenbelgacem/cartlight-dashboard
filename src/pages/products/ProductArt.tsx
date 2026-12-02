import type { ReactNode } from 'react'
import type { Product } from '../../data/types'
import { cx } from '../../lib/cx'

// Drawn artwork instead of photos: no image files, no photo licences, and it follows the theme.
const COLOURS = ['var(--accent)', 'var(--link)', 'var(--fg)'] as const
const HOLE = 'var(--surface)'

function hash(text: string) {
  let value = 0
  for (const character of text) value = (value * 31 + (character.codePointAt(0) ?? 0)) >>> 0
  return value
}

type Shapes = (a: string, b: string, c: string) => ReactNode

// Used for any product that has no picture of its own, for example one you add in the edit form.
const CATEGORY_MOTIFS: Record<Product['category'], Shapes> = {
  Kitchen: (a, b) => (
    <>
      <circle cx="100" cy="70" r="48" fill={a} />
      <circle cx="100" cy="70" r="32" fill={HOLE} />
      <circle cx="100" cy="70" r="14" fill={b} />
    </>
  ),
  Home: (a, b) => (
    <>
      <path d="M60 120V70a40 40 0 0 1 80 0v50z" fill={a} />
      <path d="M78 120V74a22 22 0 0 1 44 0v46z" fill={HOLE} />
      <rect x="40" y="118" width="120" height="6" rx="3" fill={b} />
    </>
  ),
  Beauty: (a, b, c) => (
    <>
      <rect x="78" y="48" width="44" height="72" rx="14" fill={a} />
      <rect x="90" y="30" width="20" height="22" rx="4" fill={b} />
      <circle cx="100" cy="22" r="9" fill={c} />
    </>
  ),
  Food: (a, b) => (
    <>
      <rect x="70" y="44" width="60" height="76" rx="12" fill={a} />
      <rect x="64" y="30" width="72" height="18" rx="6" fill={b} />
      <circle cx="100" cy="84" r="14" fill={HOLE} />
    </>
  ),
  Fashion: (a, b) => (
    <>
      <path d="M30 110 L100 30 L170 110 Z" fill={a} />
      <path d="M30 110 Q65 85 100 110 T170 110 V124 H30 Z" fill={b} />
    </>
  ),
}

const PETALS = [0, 1, 2, 3, 4].map((index) => {
  const angle = ((index * 72 - 90) * Math.PI) / 180
  return { x: (100 + 10 * Math.cos(angle)).toFixed(1), y: (86 + 10 * Math.sin(angle)).toFixed(1) }
})

// One picture per sample product, so no two products look alike.
const PRODUCT_MOTIFS: Record<string, Shapes> = {
  // Olive wood cutting board: a board with a hanging hole and wood grain.
  'p-01': (a, b) => (
    <g transform="rotate(-8 100 70)">
      <rect x="40" y="42" width="120" height="56" rx="14" fill={a} />
      <circle cx="62" cy="70" r="7" fill={HOLE} />
      <path
        d="M86 58h54M86 70h40M86 82h54"
        stroke={b}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  ),
  // Handwoven palm basket: a handle, a basket and woven lines.
  'p-02': (a, b) => (
    <>
      <path d="M66 64C66 22 134 22 134 64" stroke={b} strokeWidth="7" fill="none" />
      <path d="M48 62H152L140 114H60Z" fill={a} />
      <path
        d="M56 78H144M60 92H140M64 104H136"
        stroke={HOLE}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  // Ceramic tagine pot: a cone lid on a dish.
  'p-03': (a, b, c) => (
    <>
      <path d="M56 100Q68 66 100 46Q132 66 144 100Z" fill={a} />
      <circle cx="100" cy="40" r="8" fill={c} />
      <path d="M44 100H156L146 114H54Z" fill={b} />
    </>
  ),
  // Leather card pouch: a pouch with a flap and a clasp.
  'p-05': (a, b, c) => (
    <>
      <rect x="52" y="48" width="96" height="68" rx="12" fill={a} />
      <path d="M52 60Q52 48 64 48H136Q148 48 148 60V78L100 98L52 78Z" fill={b} />
      <circle cx="100" cy="94" r="6" fill={c} />
    </>
  ),
  // Brass lantern: a ring, a cap, glass with a flame and a base.
  'p-06': (a, b, c) => (
    <>
      <circle cx="100" cy="24" r="8" stroke={c} strokeWidth="4" fill="none" />
      <path d="M70 48L88 33H112L130 48Z" fill={b} />
      <rect x="74" y="48" width="52" height="60" rx="6" fill={a} />
      <rect x="84" y="55" width="32" height="46" rx="4" fill={HOLE} />
      <path d="M100 64Q110 77 100 92Q90 77 100 64Z" fill={c} />
      <rect x="68" y="106" width="64" height="9" rx="4" fill={b} />
    </>
  ),
  // Linen tablecloth: a table top with a cloth that hangs down with a zigzag edge.
  'p-07': (a, b) => (
    <>
      <path d="M46 44H154L172 66H28Z" fill={a} />
      <path d="M28 66H172V104L154 94L136 104L118 94L100 104L82 94L64 104L46 94L28 104Z" fill={b} />
      <path d="M60 74V92M100 74V92M140 74V92" stroke={HOLE} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  // Harissa gift set: a gift box with a ribbon and a bow.
  'p-09': (a, b, c) => (
    <>
      <rect x="50" y="62" width="100" height="54" rx="6" fill={a} />
      <rect x="44" y="48" width="112" height="18" rx="5" fill={b} />
      <rect x="94" y="48" width="12" height="68" fill={c} />
      <circle cx="90" cy="38" r="10" stroke={c} strokeWidth="5" fill="none" />
      <circle cx="110" cy="38" r="10" stroke={c} strokeWidth="5" fill="none" />
    </>
  ),
  // Cotton scarf: a wavy striped band with fringe at both ends.
  'p-10': (a, b) => (
    <g transform="translate(0 8)">
      <path d="M36 52Q68 30 100 52T164 52V76Q132 98 100 76T36 76Z" fill={a} />
      <path d="M36 64Q68 42 100 64T164 64" stroke={b} strokeWidth="5" fill="none" />
      <path
        d="M164 55H176M164 62H176M164 69H176M36 55H24M36 62H24M36 69H24"
        stroke={b}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  ),
  // Rose water: a round bottle with a flower on it.
  'p-11': (a, b, c) => (
    <>
      <rect x="88" y="28" width="24" height="12" rx="4" fill={c} />
      <rect x="92" y="40" width="16" height="28" rx="4" fill={b} />
      <circle cx="100" cy="92" r="32" fill={a} />
      {PETALS.map((petal, index) => (
        <circle key={index} cx={petal.x} cy={Number(petal.y) + 6} r="6" fill={HOLE} />
      ))}
      <circle cx="100" cy="92" r="4" fill={b} />
    </>
  ),
  // Mosaic coaster set: four tiles with a diamond on each.
  'p-12': (a, b, c) => (
    <>
      <rect x="54" y="22" width="44" height="44" rx="8" fill={a} />
      <rect x="102" y="22" width="44" height="44" rx="8" fill={b} />
      <rect x="54" y="70" width="44" height="44" rx="8" fill={c} />
      <rect x="102" y="70" width="44" height="44" rx="8" fill={a} />
      <rect x="69" y="37" width="14" height="14" fill={HOLE} transform="rotate(45 76 44)" />
      <rect x="117" y="37" width="14" height="14" fill={HOLE} transform="rotate(45 124 44)" />
      <rect x="69" y="85" width="14" height="14" fill={HOLE} transform="rotate(45 76 92)" />
      <rect x="117" y="85" width="14" height="14" fill={HOLE} transform="rotate(45 124 92)" />
    </>
  ),
}

/** A small drawn picture for a product. Decorative, so screen readers skip it. */
export function ProductArt({ product, className }: { product: Product; className?: string }) {
  const seed = hash(product.id)
  const [a, b, c] = [COLOURS[seed % 3], COLOURS[(seed + 1) % 3], COLOURS[(seed + 2) % 3]]
  const motif = PRODUCT_MOTIFS[product.id] ?? CATEGORY_MOTIFS[product.category]

  return (
    <svg
      viewBox="0 0 200 140"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={cx('block h-auto w-full', className)}
    >
      <rect width="200" height="140" fill="var(--raised)" />
      {motif(a, b, c)}
    </svg>
  )
}
