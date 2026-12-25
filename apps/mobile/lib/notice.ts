type NoticeState = {
  isRiding: boolean
  isUnsaved: boolean
  cyclewaysFailed: boolean
  isLocationDenied: boolean
  hasCompass: boolean
  needsCalibration: boolean
}

export type Notice = { title: string; hint: string }

export function noticeFor({
  isRiding,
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
  // Los demás no se resuelven pedaleando y taparían al ciclista (0052)
  if (isRiding) return null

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
