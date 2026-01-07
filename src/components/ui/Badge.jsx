import React from 'react'

export function Badge({ children }) {
  return (
    <span className="bg-[var(--purple)] text-white px-3 py-1 rounded-full text-sm">{children}</span>
  )
}
