import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native'

// La tabla de letra de design.md
const VARIANTS = {
  turnDistance: 'font-number text-[64px] leading-[66px] font-bold',
  speed: 'font-number text-[52px] leading-[54px] font-bold',
  total: 'font-number text-[46px] leading-[50px] font-bold',
  roundaboutExit: 'font-number text-[44px] leading-[48px] font-bold',
  distance: 'font-number text-[36px] leading-[40px] font-bold',
  progress: 'font-number text-[26px] leading-[30px] font-bold',
  alertMark: 'font-number text-[24px] leading-[28px] font-bold',
  smallRoundaboutExit: 'font-number text-[20px] leading-[24px] font-bold',
  way: 'font-sans text-[26px] leading-[30px] font-bold',
  street: 'font-sans text-[26px] leading-[30px] font-semibold',
  title: 'font-sans text-[24px] leading-[28px] font-bold',
  upcoming: 'font-sans text-[22px] leading-[26px] font-semibold',
  label: 'font-sans text-[20px] font-semibold',
  unit: 'font-sans text-[20px] leading-6 font-semibold',
  body: 'font-sans text-[20px] leading-[26px]',
  field: 'font-sans text-[17px] font-semibold',
  help: 'font-sans text-[15px]',
} as const

const TONES = {
  default: 'text-foreground',
  muted: 'text-muted-foreground',
  onPrimary: 'text-primary-foreground',
  onAccent: 'text-accent-foreground',
} as const

type TextProps = Omit<NativeTextProps, 'className' | 'style'> & {
  variant: keyof typeof VARIANTS
  tone?: keyof typeof TONES
}

// React Native no hereda la letra ni el color del contenedor
export function Text({ variant, tone = 'default', ...props }: TextProps) {
  return <NativeText className={`${VARIANTS[variant]} ${TONES[tone]}`} {...props} />
}
