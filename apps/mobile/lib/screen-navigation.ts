import { type Dispatch, type SetStateAction, useCallback, useEffect } from 'react'
import { BackHandler } from 'react-native'
import type { CameraMode } from './follow-camera.ts'
import { useRouteEndpoints } from './route-endpoints.ts'
import { previousScreen, type Screen } from './screen.ts'

type ScreenNavigationOptions = {
  screen: Screen
  setScreen: Dispatch<SetStateAction<Screen>>
  changeMode: (next: CameraMode) => void
}

type PickScreen = 'pick-start' | 'pick-destination' | 'pick-place'

type ScreenNavigation = {
  goHome: () => void
  goBack: () => boolean
  returnToRider: () => void
  pickOnMap: (next: PickScreen) => void
}

export function useScreenNavigation({
  screen,
  setScreen,
  changeMode,
}: ScreenNavigationOptions): ScreenNavigation {
  const { destination, clear } = useRouteEndpoints()
  const hasDestination = destination !== null

  const goHome = useCallback(() => {
    clear()
    changeMode('follow')
    setScreen('home')
  }, [changeMode, clear, setScreen])

  const returnToRider = useCallback(() => {
    changeMode('follow-heading')
    setScreen('riding')
  }, [changeMode, setScreen])

  const pickOnMap = useCallback(
    (next: PickScreen) => {
      changeMode('free')
      setScreen(next)
    },
    [changeMode, setScreen],
  )

  const goBack = useCallback(() => {
    const previous = previousScreen(screen, hasDestination)
    if (previous === null) return false
    if (previous === 'home') goHome()
    else if (screen === 'overview') returnToRider()
    else setScreen(previous)
    return true
  }, [goHome, hasDestination, returnToRider, screen, setScreen])

  // En el inicio no hay destino, salvo que lo acabe de fijar «Ir de nuevo»
  useEffect(() => {
    if (screen === 'home' && hasDestination) setScreen('preview')
  }, [hasDestination, screen, setScreen])

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', goBack)
    return () => subscription.remove()
  }, [goBack])

  return { goHome, goBack, returnToRider, pickOnMap }
}
