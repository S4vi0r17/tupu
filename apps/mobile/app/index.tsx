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
import { useRef, useState } from 'react'
import { type NativeSyntheticEvent, StyleSheet, View } from 'react-native'
import { ArrivalPanel } from '../components/arrival-panel.tsx'
import { CenterMarker } from '../components/center-marker.tsx'
import { CoordinatesSheet } from '../components/coordinates-sheet.tsx'
import { CyclewayLayers } from '../components/cycleway-layers.tsx'
import { Dock } from '../components/dock.tsx'
import { DockCards } from '../components/dock-cards.tsx'
import { DrawnRoute } from '../components/drawn-route.tsx'
import { EndRidePanel } from '../components/end-ride-panel.tsx'
import { HomeNotice } from '../components/home-notice.tsx'
import { HomeSheet } from '../components/home-sheet.tsx'
import { KeepAwake } from '../components/keep-awake.tsx'
import { MapLegend } from '../components/map-legend.tsx'
import { PickSheet } from '../components/pick-sheet.tsx'
import { PlaceSheet } from '../components/place-sheet.tsx'
import { PreviewSheet } from '../components/preview-sheet.tsx'
import { RideHeader } from '../components/ride-header.tsx'
import { RidePanel } from '../components/ride-panel.tsx'
import { RideViewButton } from '../components/ride-view-button.tsx'
import { RiderPuck } from '../components/rider-puck.tsx'
import { SplashCurtain } from '../components/splash-curtain.tsx'
import { StartSheet } from '../components/start-sheet.tsx'
import { useArrival } from '../lib/arrival.ts'
import { useBaseMap } from '../lib/base-map.ts'
import { useCourse } from '../lib/course.ts'
import { useCycleways } from '../lib/cycleways.ts'
import { useFollowCamera } from '../lib/follow-camera.ts'
import { useFollowZoom } from '../lib/follow-zoom.ts'
import { useHeading } from '../lib/heading.ts'
import { useCurrentLocation } from '../lib/location.ts'
import { noticeFor } from '../lib/notice.ts'
import { useOpeningView } from '../lib/opening-view.ts'
import { useRecording } from '../lib/recording.ts'
import { useRide } from '../lib/ride.ts'
import { useRouteEndpoints } from '../lib/route-endpoints.ts'
import { useRouteFraming } from '../lib/route-framing.ts'
import { useRoutePlan } from '../lib/route-plan.ts'
import { useSavedPlaces } from '../lib/saved-places.ts'
import { isRideActive, isRidePanelShown, type Screen } from '../lib/screen.ts'
import { useScreenNavigation } from '../lib/screen-navigation.ts'

const PICK_TARGETS = {
  'pick-start': 'start',
  'pick-destination': 'destination',
  'pick-place': 'place',
} as const

export default function MapScreen() {
  const baseMap = useBaseMap()
  const { collection, isError } = useCycleways()

  const location = useCurrentLocation()
  const { permission, fix } = location
  const point = fix?.point ?? null
  const openingView = useOpeningView(location)

  const [isMapReady, setIsMapReady] = useState(false)
  const mapRef = useRef<MapRef>(null)
  const cameraRef = useRef<CameraRef>(null)
  const { start, destination, setStart, startFromGps, setDestination } = useRouteEndpoints()
  const plan = useRoutePlan(point)
  const saved = useSavedPlaces()
  const place = saved.places.find(
    ({ lat, lng }) => lat === destination?.lat && lng === destination.lng,
  )

  const [screen, setScreen] = useState<Screen>('home')
  const isRiding = isRideActive(screen)
  const course = useCourse(fix, isRiding)
  const { degrees, hasCompass, needsCalibration } = useHeading(permission === 'granted', course)
  const isPicking =
    screen === 'pick-destination' || screen === 'pick-start' || screen === 'pick-place'
  const { route, step, doneLine, isRerouting } = useRide({
    // También al llegar: apagarla cortaría «Ha llegado a su destino»
    isActive: isRiding || screen === 'arrived',
    planned: plan.status === 'ready' ? plan : null,
    destination,
    fix,
  })

  const headingZoom = useFollowZoom(step)
  const { mode, cycleMode, releaseOnGesture, changeMode } = useFollowCamera({
    cameraRef,
    point,
    headingDegrees: degrees,
    headingZoom,
  })
  const { goHome, goBack, returnToRider, pickOnMap } = useScreenNavigation({
    screen,
    setScreen,
    changeMode,
  })
  useRouteFraming({
    cameraRef,
    bounds: route?.bounds ?? null,
    isActive: screen === 'preview' || screen === 'overview',
    changeMode,
  })

  // Antes que la llegada: el último punto se guarda y después se cierra el recorrido
  const recording = useRecording(fix)
  const summary = useArrival({ step, screen, setScreen, finishRecording: recording.finish })
  const [closedNotice, setClosedNotice] = useState<string | null>(null)
  const [isWayShown, setIsWayShown] = useState(true)

  const goTo = (next: Point) => {
    setDestination(next)
    setScreen('preview')
  }

  const confirmPick = async () => {
    if (screen === 'pick-place') {
      setScreen('name-place')
      return
    }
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

  const startRide = () => {
    if (!destination) return
    recording.start(destination)
    returnToRider()
  }

  const onRegionWillChange = (event: NativeSyntheticEvent<ViewStateChangeEvent>) => {
    releaseOnGesture(event.nativeEvent)
  }

  const onLongPress = (event: NativeSyntheticEvent<PressEvent>) => {
    if (isRiding || screen === 'arrived') return
    if (screen === 'name-place') pickOnMap('pick-place')
    else pickOnMap(isPicking ? screen : 'pick-destination')
    cameraRef.current?.easeTo({ center: event.nativeEvent.lngLat, duration: 300 })
  }

  // Recién al guardar: con el nombre abierto, el mapa todavía se puede mover
  const addPlace = async (name: string) => {
    const center = await mapRef.current?.getCenter()
    if (!center) return

    const [lng, lat] = center
    saved.add(name, { lat, lng })
    goHome()
  }

  const isHome = screen === 'home'
  const notice = noticeFor({
    isHome,
    isUnsaved: isRiding && recording.isFailed,
    cyclewaysFailed: isError,
    isLocationDenied: permission === 'denied',
    hasCompass,
    needsCalibration,
  })

  return (
    <View className="flex-1">
      {openingView ? (
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFill}
          mapStyle={baseMap}
          attribution
          logo={false}
          onRegionWillChange={onRegionWillChange}
          onLongPress={onLongPress}
          onDidFinishLoadingStyle={() => setIsMapReady(true)}
        >
          <Camera ref={cameraRef} initialViewState={openingView} />

          <CyclewayLayers collection={collection} />

          <DrawnRoute
            path={route?.path ?? null}
            isDrawnAtOnce={isRiding}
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
      ) : null}

      {isPicking || screen === 'name-place' ? <CenterMarker /> : null}
      {isRiding ? <KeepAwake /> : null}

      {screen === 'riding' ? <RideHeader onEnd={goBack} /> : null}

      {isHome && notice && notice.title !== closedNotice ? (
        <HomeNotice notice={notice} onClose={() => setClosedNotice(notice.title)} />
      ) : null}

      <Dock screen={screen} planStatus={plan.status} notice={isHome ? null : notice}>
        {screen === 'home' ? (
          <HomeSheet
            mode={mode}
            places={saved.places}
            onGoTo={({ lat, lng }) => goTo({ lat, lng })}
            onCycleMode={cycleMode}
            onOpenRides={() => router.push('/rides')}
            onOpenLegend={() => setScreen('legend')}
            onPickOnMap={() => pickOnMap('pick-destination')}
            onAddPlace={() => pickOnMap('pick-place')}
          />
        ) : null}

        {screen === 'legend' ? (
          <MapLegend hasRoute={destination !== null} onClose={goBack} />
        ) : null}

        {screen === 'coordinates' ? <CoordinatesSheet onSubmit={goTo} onCancel={goBack} /> : null}

        {screen === 'start' ? (
          <StartSheet
            onUseLocation={() => {
              startFromGps()
              setScreen('preview')
            }}
            onPickOnMap={() => pickOnMap('pick-start')}
            onCancel={goBack}
          />
        ) : null}

        {isPicking ? (
          <PickSheet
            target={PICK_TARGETS[screen]}
            onConfirm={confirmPick}
            onPasteCoordinates={() => setScreen('coordinates')}
            onCancel={goBack}
          />
        ) : null}

        {screen === 'preview' ? (
          <PreviewSheet
            plan={plan}
            isLocationDenied={permission === 'denied'}
            isStartOnMap={start !== null && !start.fromGps}
            placeName={place?.name ?? null}
            onEditPlace={() => setScreen('edit-place')}
            onStart={startRide}
            onOpenLegend={() => setScreen('legend')}
            onChangeStart={() => setScreen('start')}
            onChangeDestination={() => pickOnMap('pick-destination')}
            onPickStart={() => pickOnMap('pick-start')}
            onPickDestination={() => pickOnMap('pick-destination')}
            onQuit={goHome}
          />
        ) : null}

        {screen === 'name-place' ? (
          <PlaceSheet savedName={null} onSave={addPlace} onCancel={goBack} />
        ) : null}

        {screen === 'edit-place' && place ? (
          <PlaceSheet
            savedName={place.name}
            onSave={(name) => {
              saved.rename(place.id, name)
              setScreen('preview')
            }}
            onDelete={() => {
              saved.remove(place.id)
              setScreen('preview')
            }}
            onCancel={goBack}
          />
        ) : null}

        {isRidePanelShown(screen) && route ? (
          <DockCards>
            {screen === 'riding' ? (
              <RideViewButton
                isFollowing={mode !== 'free'}
                onReturn={returnToRider}
                onShowRoute={() => setScreen('overview')}
              />
            ) : null}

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
          </DockCards>
        ) : null}

        {screen === 'ending' ? (
          <DockCards>
            <EndRidePanel
              onContinue={goBack}
              onSave={() => {
                recording.finish()
                goHome()
              }}
              onDiscard={() => {
                recording.discard()
                goHome()
              }}
            />
          </DockCards>
        ) : null}

        {screen === 'arrived' ? (
          <DockCards>
            <ArrivalPanel summary={summary} onDone={goHome} />
          </DockCards>
        ) : null}
      </Dock>

      <SplashCurtain isLocating={!openingView} isMapReady={isMapReady} />
    </View>
  )
}
