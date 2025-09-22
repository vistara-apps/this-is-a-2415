import React from 'react'

const Card = ({ 
  children, 
  variant = 'default',
  className = '',
  ...props 
}) => {
  const variants = {
    default: 'bg-surface shadow-card border border-gray-100',
    elevated: 'bg-surface shadow-dialog border border-gray-100'
  }
  
  const classes = `
    rounded-lg p-6
    ${variants[variant]}
    ${className}
  `.trim()

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card