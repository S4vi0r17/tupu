export type Screen =
  | 'home'
  | 'legend'
  | 'pick-destination'
  | 'coordinates'
  | 'preview'
  | 'pick-place'
  | 'name-place'
  | 'edit-place'
  | 'start'
  | 'pick-start'
  | 'riding'
  | 'ending'
  | 'overview'
  | 'arrived'

// Con «¿Terminar el paseo?» abierto, el viaje sigue
export function isRideActive(screen: Screen): boolean {
  return isRidePanelShown(screen) || screen === 'ending'
}

export function isRidePanelShown(screen: Screen): boolean {
  return screen === 'riding' || screen === 'overview'
}

// `null` sale de la app
export function previousScreen(screen: Screen, hasDestination: boolean): Screen | null {
  switch (screen) {
    case 'home':
      return null
    case 'preview':
    case 'arrived':
    case 'pick-place':
      return 'home'
    case 'legend':
    case 'pick-destination':
      return hasDestination ? 'preview' : 'home'
    case 'coordinates':
      return 'pick-destination'
    case 'start':
    case 'edit-place':
      return 'preview'
    case 'name-place':
      return 'pick-place'
    case 'pick-start':
      return 'start'
    case 'riding':
      return 'ending'
    case 'ending':
    case 'overview':
      return 'riding'
  }
}
