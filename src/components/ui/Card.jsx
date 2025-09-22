import React from 'react'
import { cn } from '../../utils/cn'

const variants = {
  default: 'card',
  elevated: 'card-elevated',
}

function Card({ children, variant = 'default', className, ...props }) {
  return (
    <div
      className={cn(variants[variant], className)}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card