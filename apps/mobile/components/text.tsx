import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native'

type TextProps = NativeTextProps & {
  /** Para un número grande: la letra condensada. */
  isNumber?: boolean
}

// React Native no hereda la letra ni el color del contenedor
export function Text({ className = 'text-foreground', isNumber = false, ...props }: TextProps) {
  return (
    <NativeText className={`${isNumber ? 'font-number' : 'font-sans'} ${className}`} {...props} />
  )
}
