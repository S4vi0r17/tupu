export type Screen =
  | 'home'
  | 'legend'
  | 'destination'
  | 'pick-destination'
  | 'coordinates'
  | 'preview'
  | 'start'
  | 'pick-start'
  | 'riding'
  | 'ending'
  | 'overview'
  | 'arrived'

/** A dónde lleva «Atrás» o «Cancelar»; `null` sale de la app. */
export function previousScreen(screen: Screen, hasDestination: boolean): Screen | null {
  switch (screen) {
    case 'home':
      return null
    case 'legend':
    case 'preview':
    case 'arrived':
      return 'home'
    case 'destination':
      return hasDestination ? 'preview' : 'home'
    case 'pick-destination':
    case 'coordinates':
      return 'destination'
    case 'start':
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
