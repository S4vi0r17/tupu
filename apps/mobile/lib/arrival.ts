import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'
import type { RideStep } from './guide.ts'
import type { RideSummary } from './ride-recorder.ts'
import { isRidePanelShown, type Screen } from './screen.ts'

type ArrivalOptions = {
  step: RideStep | null
  screen: Screen
  setScreen: Dispatch<SetStateAction<Screen>>
  finishRecording: () => RideSummary | null
}

export function useArrival({
  step,
  screen,
  setScreen,
  finishRecording,
}: ArrivalOptions): RideSummary | null {
  const [summary, setSummary] = useState<RideSummary | null>(null)
  const hasArrived = step?.progress?.hasArrived ?? false

  useEffect(() => {
    if (!hasArrived || !isRidePanelShown(screen)) return
    setSummary(finishRecording())
    setScreen('arrived')
  }, [finishRecording, hasArrived, screen, setScreen])

  return summary
}
