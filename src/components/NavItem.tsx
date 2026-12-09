import type { AnchorHTMLAttributes } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface NavItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
  /** Extra routes that also mark this item as active (e.g. a dropdown parent). */
  also?: string[]
}

export default function NavItem({ to, also = [], children, ...rest }: NavItemProps) {
  const { pathname } = useLocation()
  const active = [to, ...also].includes(pathname)
  return (
    <Link to={to} data-active={active ? '' : undefined} aria-current={active ? 'page' : undefined} {...rest}>
      {children}
    </Link>
  )
}
