import { View } from 'react-native'
import type { Notice } from '../lib/notice.ts'
import { Button } from './button.tsx'
import { Panel } from './panel.tsx'

export function HomeNotice({ notice, onClose }: { notice: Notice; onClose: () => void }) {
  return (
    <View className="absolute inset-x-0 top-0 pt-safe" pointerEvents="box-none">
      <View className="m-3.5">
        <Panel isAlert title={notice.title} hint={notice.hint}>
          <Button label="Entendido" onPress={onClose} />
        </Panel>
      </View>
    </View>
  )
}
