import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
}

/**
 * Design system button.
 * Accessible by default: native <button> element (keyboard + screen readers),
 * styles driven by tokens (CSS variables) → follows the active theme.
 */
export function Button({ variant = 'primary', ...props }: ButtonProps) {
  return <button className="ds-button" data-variant={variant} {...props} />
}

export type { ButtonProps }
