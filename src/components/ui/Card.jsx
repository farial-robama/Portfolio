import React from 'react'

export function Card({ children, className = '' }) {
  return (
    <div className={`card-bg p-6 rounded-xl shadow-lg ${className}`}>
      {children}
    </div>
  )
}
