type NoticeState = {
  isHome: boolean
  isUnsaved: boolean
  cyclewaysFailed: boolean
  isLocationDenied: boolean
  hasCompass: boolean
  needsCalibration: boolean
}

export type Notice = { title: string; hint: string }

export function noticeFor({
  isHome,
  isUnsaved,
  cyclewaysFailed,
  isLocationDenied,
  hasCompass,
  needsCalibration,
}: NoticeState): Notice | null {
  if (isUnsaved) {
    return { title: 'Este recorrido no se está guardando', hint: 'La ruta y la voz siguen igual.' }
  }
  if (isLocationDenied) {
    return {
      title: 'No sabemos dónde estás',
      hint: 'Da permiso de ubicación para verte en el mapa.',
    }
  }
  // Los demás no impiden seguir: en otro paso taparían el mapa o al ciclista (0052)
  if (!isHome) return null

  if (cyclewaysFailed) {
    return { title: 'No se cargaron las ciclovías', hint: 'El mapa y las rutas funcionan igual.' }
  }
  if (!hasCompass) {
    return { title: 'Sin brújula', hint: 'Este teléfono no puede mostrar hacia dónde miras.' }
  }
  if (needsCalibration) {
    return { title: 'Brújula perdida', hint: 'Mueve el teléfono dibujando un ocho.' }
  }
  return null
}
