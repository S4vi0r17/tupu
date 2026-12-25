import { Text as NativeText, type TextProps } from 'react-native'

// React Native no hereda la letra ni el color del contenedor
export function Text({ className = 'text-foreground', ...props }: TextProps) {
  return <NativeText className={`font-sans ${className}`} {...props} />
}
