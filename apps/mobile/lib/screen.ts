export type Screen =
  | 'home'
  | 'legend'
  | 'destination'
  | 'pick-destination'
  | 'coordinates'
  | 'preview'
  | 'place'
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
      return 'home'
    case 'legend':
    case 'destination':
      return hasDestination ? 'preview' : 'home'
    // Del inicio se va directo; al cambiar un destino se pasa antes por «¿A dónde vas?»
    case 'pick-destination':
    case 'coordinates':
      return hasDestination ? 'destination' : 'home'
    case 'start':
    case 'place':
      return 'preview'
    case 'pick-start':
      return 'start'
    case 'riding':
      return 'ending'
    case 'ending':
    case 'overview':
      return 'riding'
  }
}
