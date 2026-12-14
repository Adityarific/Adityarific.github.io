'use client'
import Link from 'next/link'
import { forwardRef, type ComponentProps } from 'react'
import { useTransition } from './TransitionProvider'

/** next/link that plays the page transition before navigating. */
export const TransitionLink = forwardRef<HTMLAnchorElement, ComponentProps<typeof Link>>(function TransitionLink(
  { href, onClick, ...rest },
  ref,
) {
  const { go } = useTransition()
  return (
    <Link
      ref={ref}
      href={href}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        go(typeof href === 'string' ? href : href.pathname ?? '/')
      }}
      {...rest}
    />
  )
})
