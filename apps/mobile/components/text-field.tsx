import { TextInput, type TextInputProps } from 'react-native'

export function TextField(props: Omit<TextInputProps, 'className' | 'style'>) {
  return (
    <TextInput
      className="min-h-12 rounded-md border border-input bg-background pr-3 pl-3 font-sans text-[17px] text-foreground placeholder:text-muted-foreground"
      {...props}
    />
  )
}
