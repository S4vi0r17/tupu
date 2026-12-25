import * as Speech from 'expo-speech'

// Solo el idioma: expo-speech no entiende la región y con `es-ES` usaría el del teléfono
const LANGUAGE = 'es'

export function say(phrase: string) {
  // Las frases se encolan: sin cortar la anterior, el giro llegaría tarde
  Speech.stop()
  Speech.speak(phrase, { language: LANGUAGE })
}

export function stopTalking() {
  Speech.stop()
}
