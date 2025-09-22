import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'default',
  disabled = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-600 focus:ring-primary shadow-sm',
    secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200 focus:ring-gray-500',
    outline: 'border border-gray-300 bg-surface text-text-primary hover:bg-gray-50 focus:ring-primary',
    destructive: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
    accent: 'bg-accent text-white hover:bg-orange-600 focus:ring-accent'
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-sm',
    default: 'px-4 py-2 text-base rounded-md',
    lg: 'px-6 py-3 text-lg rounded-lg'
  }
  
  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `.trim()

  return (
    <button
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button