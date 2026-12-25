import {
  Camera,
  type CameraRef,
  type MapRef,
  Map as MapView,
  type PressEvent,
  type ViewStateChangeEvent,
} from '@maplibre/maplibre-react-native'
import type { Point } from '@tupu/geo'
import { router } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  BackHandler,
  KeyboardAvoidingView,
  type NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native'
import Animated from 'react-native-reanimated'
import { ArrivalPanel } from '../components/arrival-panel.tsx'
import { Button } from '../components/button.tsx'
import { CameraModeButton } from '../components/camera-mode-button.tsx'
import { CenterMarker } from '../components/center-marker.tsx'
import { CoordinatesPanel } from '../components/coordinates-panel.tsx'
import { CyclewayLayers } from '../components/cycleway-layers.tsx'
import { DrawnRoute } from '../components/drawn-route.tsx'
import { EndpointField } from '../components/endpoint-field.tsx'
import { KeepAwake } from '../components/keep-awake.tsx'
import { MapButton } from '../components/map-button.tsx'
import { LegendButton, MapLegend } from '../components/map-legend.tsx'
import { Panel } from '../components/panel.tsx'
import { PreviewPanel } from '../components/preview-panel.tsx'
import { RidePanel } from '../components/ride-panel.tsx'
import { RiderPuck } from '../components/rider-puck.tsx'
import { SpeedBadge } from '../components/speed-badge.tsx'
import { useBaseMap } from '../lib/base-map.ts'
import { useFollowCamera } from '../lib/camera.ts'
import { useCycleways } from '../lib/cycleways.ts'
import { useFollowZoom } from '../lib/follow-zoom.ts'
import { useHeading } from '../lib/heading.ts'
import { useCurrentLocation } from '../lib/location.ts'
import { LIMA_CENTER } from '../lib/map.ts'
import { appear, cut, LEAVE_MS, leave, rise } from '../lib/motion.ts'
import { noticeFor } from '../lib/notice.ts'
import { useRecording } from '../lib/recording.ts'
import { useRide } from '../lib/ride.ts'
import type { RideSummary } from '../lib/rides.ts'
import { useRoutePlan } from '../lib/route.ts'
import { useRouteEndpoints } from '../lib/route-endpoints.ts'
import { previousScreen, type Screen } from '../lib/screen.ts'
import { useSpeed } from '../lib/speed.ts'

const INITIAL_ZOOM = 14

// Deja libres los dos puntos arriba y el panel abajo
const ROUTE_PADDING = { top: 190, right: 40, bottom: 385, left: 40 }

export default function MapScreen() {
  const baseMap = useBaseMap()
  const { collection, isError } = useCycleways()

  const { permission, fix } = useCurrentLocation()
  const point = fix?.point ?? null
  const kmh = useSpeed(fix)
  const { degrees, hasCompass, needsCalibration } = useHeading(permission === 'granted')

  const mapRef = useRef<MapRef>(null)
  const cameraRef = useRef<CameraRef>(null)
  const { start, destination, setStart, startFromGps, setDestination, clear } = useRouteEndpoints()
  const plan = useRoutePlan(point)

  const [screen, setScreen] = useState<Screen>('home')
  const isRiding = screen === 'riding' || screen === 'ending' || screen === 'overview'
  const isPicking = screen === 'pick-destination' || screen === 'pick-start'
  const { route, step, doneLine, isRerouting } = useRide({
    // También al llegar: apagarla cortaría «Ha llegado a su destino»
    isActive: isRiding || screen === 'arrived',
    planned: plan.status === 'ready' ? plan : null,
    destination,
    fix,
  })

  const { mode, cycleMode, releaseOnGesture, changeMode } = useFollowCamera({
    cameraRef,
    point,
    headingDegrees: degrees,
    headingZoom: useFollowZoom(step),
  })

  // Antes que la llegada: el último punto se guarda y después se cierra el recorrido
  const recording = useRecording(fix)
  const [isWayShown, setIsWayShown] = useState(true)
  const [summary, setSummary] = useState<RideSummary | null>(null)
  const hasArrived = step?.progress?.hasArrived ?? false
  useEffect(() => {
    if (!hasArrived || (screen !== 'riding' && screen !== 'overview')) return
    setSummary(recording.finish())
    setScreen('arrived')
  }, [hasArrived, recording.finish, screen])

  const goHome = useCallback(() => {
    clear()
    changeMode('follow')
    setScreen('home')
  }, [changeMode, clear])

  const returnToRider = useCallback(() => {
    changeMode('follow-heading')
    setScreen('riding')
  }, [changeMode])

  const goBack = useCallback(() => {
    const previous = previousScreen(screen, destination !== null)
    if (previous === null) return false
    if (previous === 'home') goHome()
    else if (screen === 'overview') returnToRider()
    else setScreen(previous)
    return true
  }, [destination, goHome, returnToRider, screen])

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', goBack)
    return () => subscription.remove()
  }, [goBack])

  const routeBounds = route?.bounds ?? null
  useEffect(() => {
    if ((screen !== 'preview' && screen !== 'overview') || !routeBounds) return
    changeMode('free')
    cameraRef.current?.fitBounds(routeBounds, { bearing: 0, padding: ROUTE_PADDING, duration: 600 })
  }, [changeMode, routeBounds, screen])

  const pick = (next: 'pick-start' | 'pick-destination') => {
    changeMode('free')
    setScreen(next)
  }

  const goTo = (next: Point) => {
    setDestination(next)
    setScreen('preview')
  }

  const confirmPick = async () => {
    const center = await mapRef.current?.getCenter()
    if (!center) return

    const [lng, lat] = center
    if (screen === 'pick-destination') {
      goTo({ lat, lng })
      return
    }
    setStart({ point: { lat, lng }, fromGps: false })
    setScreen('preview')
  }

  const ride = () => {
    if (!destination) return
    recording.start(destination)
    returnToRider()
  }

  const onRegionWillChange = (event: NativeSyntheticEvent<ViewStateChangeEvent>) => {
    releaseOnGesture(event.nativeEvent)
  }

  const onLongPress = (event: NativeSyntheticEvent<PressEvent>) => {
    if (isRiding || screen === 'arrived') return
    pick(screen === 'pick-start' ? 'pick-start' : 'pick-destination')
    cameraRef.current?.easeTo({ center: event.nativeEvent.lngLat, duration: 300 })
  }

  const notice = noticeFor({
    isRiding,
    isUnsaved: isRiding && recording.isFailed,
    cyclewaysFailed: isError,
    isLocationDenied: permission === 'denied',
    hasCompass,
    needsCalibration,
  })

  const isOnRide = screen === 'riding' || screen === 'overview'
  const dock = isOnRide ? 'ride' : screen === 'preview' ? `preview-${plan.status}` : screen
  const enterDock = isOnRide ? cut : screen === 'home' ? appear : rise(LEAVE_MS)

  return (
    <View className="flex-1">
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        mapStyle={baseMap}
        attribution
        logo={false}
        onRegionWillChange={onRegionWillChange}
        onLongPress={onLongPress}
        onDidFinishLoadingStyle={SplashScreen.hide}
      >
        <Camera ref={cameraRef} initialViewState={{ center: LIMA_CENTER, zoom: INITIAL_ZOOM }} />

        <CyclewayLayers collection={collection} />

        <DrawnRoute
          path={route?.path ?? null}
          isStill={isRiding}
          line={route?.line ?? null}
          wayMarks={route?.wayMarks}
          doneLine={doneLine}
          start={start?.point ?? null}
          destination={destination}
        />

        {fix ? (
          <RiderPuck point={fix.point} headingDegrees={degrees} accuracyM={fix.accuracyM} />
        ) : null}
      </MapView>

      {isPicking ? <CenterMarker /> : null}
      {isRiding ? <KeepAwake /> : null}

      {screen === 'preview' ? (
        <View className="absolute inset-x-0 top-0 pt-safe" pointerEvents="box-none">
          <View className="m-3.5 gap-2">
            <EndpointField
              endpoint="start"
              value={start && !start.fromGps ? 'Punto en el mapa' : 'Mi ubicación'}
              onPress={() => setScreen('start')}
            />
            <EndpointField
              endpoint="destination"
              value="Destino marcado"
              onPress={() => setScreen('destination')}
            />
          </View>
        </View>
      ) : null}

      {screen === 'riding' ? (
        <View className="absolute inset-x-0 top-0 pt-safe" pointerEvents="box-none">
          <View className="m-3.5 flex-row items-start justify-between" pointerEvents="box-none">
            <SpeedBadge kmh={kmh} />
            <MapButton label="Terminar" onPress={goBack} />
          </View>
        </View>
      ) : null}

      <KeyboardAvoidingView
        behavior="padding"
        className="absolute inset-0 justify-end"
        pointerEvents="box-none"
      >
        <View className="pb-safe" pointerEvents="box-none">
          <View className="m-3.5 gap-2.5" pointerEvents="box-none">
            {notice ? <Panel isAlert title={notice.title} hint={notice.hint} /> : null}

            <Animated.View
              key={dock}
              entering={enterDock}
              exiting={leave}
              style={styles.dock}
              pointerEvents="box-none"
            >
              {screen === 'home' ? (
                <View className="items-end gap-2.5 self-end">
                  <MapButton label="Mis rutas" onPress={() => router.push('/rides')} />
                  <LegendButton onPress={() => setScreen('legend')} />
                  <CameraModeButton mode={mode} onPress={cycleMode} />
                </View>
              ) : null}

              {screen === 'riding' ? (
                <View className="self-end">
                  {mode === 'free' ? (
                    <MapButton label="Volver a mí" onPress={returnToRider} />
                  ) : (
                    <MapButton label="Ver toda la ruta" onPress={() => setScreen('overview')} />
                  )}
                </View>
              ) : null}

              {screen === 'home' ? (
                <EndpointField
                  endpoint="destination"
                  value="¿A dónde vas?"
                  onPress={() => setScreen('destination')}
                />
              ) : null}

              {screen === 'legend' ? <MapLegend onClose={goBack} /> : null}

              {screen === 'destination' ? (
                <Panel title="¿A dónde vas?">
                  <Button
                    label="Marcar en el mapa"
                    onPress={() => pick('pick-destination')}
                    primary
                  />
                  <Button label="Pegar coordenadas" onPress={() => setScreen('coordinates')} />
                  <Button label="Cancelar" onPress={goBack} />
                </Panel>
              ) : null}

              {screen === 'coordinates' ? (
                <CoordinatesPanel onSubmit={goTo} onCancel={goBack} />
              ) : null}

              {screen === 'start' ? (
                <Panel title="¿De dónde sales?">
                  <Button
                    label="Mi ubicación"
                    onPress={() => {
                      startFromGps()
                      setScreen('preview')
                    }}
                    primary
                  />
                  <Button label="Marcar en el mapa" onPress={() => pick('pick-start')} />
                  <Button label="Cancelar" onPress={goBack} />
                </Panel>
              ) : null}

              {isPicking ? (
                <Panel
                  title={
                    screen === 'pick-start'
                      ? 'Mueve el mapa hasta tu salida'
                      : 'Mueve el mapa hasta tu destino'
                  }
                  hint="También puedes mantener presionado un punto."
                >
                  <Button
                    label={screen === 'pick-start' ? 'Salir de aquí' : 'Ir aquí'}
                    onPress={confirmPick}
                    primary
                  />
                  <Button label="Cancelar" onPress={goBack} />
                </Panel>
              ) : null}

              {screen === 'preview' ? (
                <PreviewPanel
                  plan={plan}
                  isLocationDenied={permission === 'denied'}
                  onStart={ride}
                  onPickStart={() => pick('pick-start')}
                  onPickDestination={() => pick('pick-destination')}
                  onQuit={goHome}
                />
              ) : null}

              {isOnRide && route ? (
                <RidePanel
                  step={step}
                  durationS={route.durationS}
                  elevationM={route.elevationM}
                  ways={route.ways}
                  isWayShown={isWayShown}
                  onToggleWay={() => setIsWayShown((isShown) => !isShown)}
                  isRerouting={isRerouting}
                  onReturn={screen === 'overview' ? returnToRider : undefined}
                />
              ) : null}

              {screen === 'arrived' ? <ArrivalPanel summary={summary} onDone={goHome} /> : null}

              {screen === 'ending' ? (
                <Panel title="¿Terminar el paseo?" hint="La voz se apaga.">
                  <Button label="Seguir pedaleando" onPress={goBack} primary />
                  <Button
                    label="Terminar y guardar"
                    onPress={() => {
                      recording.finish()
                      goHome()
                    }}
                  />
                  <Button
                    label="Terminar sin guardar"
                    onPress={() => {
                      recording.discard()
                      goHome()
                    }}
                  />
                </Panel>
              ) : null}
            </Animated.View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}

// Las clases de NativeWind no llegan a Animated.View
const styles = StyleSheet.create({ dock: { gap: 10 } })
