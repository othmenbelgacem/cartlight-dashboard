import { Link, type LinkProps } from 'react-router'
import { cx } from '../../lib/cx'

const VARIANTS = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  secondary: 'border border-line bg-surface text-fg hover:bg-raised',
}

type LinkButtonProps = LinkProps & { variant?: keyof typeof VARIANTS }

/** A link that looks like a button. Use it to go to another page. Use Button to do something. */
export function LinkButton({ variant = 'primary', className, ...props }: LinkButtonProps) {
  return (
    <Link
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  )
}
