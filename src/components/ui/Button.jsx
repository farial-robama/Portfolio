import React from 'react'

export function Button({ children, variant = 'primary', ...props }) {
  const base = 'px-4 py-2 rounded-md font-semibold transition-transform inline-flex items-center gap-2'
  const styles = variant === 'primary'
    ? `${base} bg-[var(--purple)] text-white hover:bg-[var(--purple-light)] shadow-md`
    : `${base} border-2 border-[var(--purple)] text-[var(--purple-light)] hover:bg-[var(--purple)] hover:text-white`

  return (
    <button className={styles} {...props}>{children}</button>
  )
}
