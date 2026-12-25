import { Blocks } from './blocks.tsx'
import { Tap } from './tap.tsx'

const ARROW = ['...#...', '..#....', '.#.....', '#######', '.#.....', '..#....', '...#...']

type BackButtonProps = { accessibilityLabel: string; onPress: () => void }

export function BackButton({ accessibilityLabel, onPress }: BackButtonProps) {
  return (
    <Tap
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      className="h-12 w-12 items-center justify-center"
    >
      <Blocks rows={ARROW} blockSize={3} color="bg-foreground" />
    </Tap>
  )
}
