import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {PermissionsAndroid, Platform, StyleSheet} from 'react-native';
import Geolocation, {GeoPosition} from 'react-native-geolocation-service';
import MapView, {Polyline, PROVIDER_GOOGLE} from 'react-native-maps';
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Heading,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import {
  MapPinned,
  Pause,
  Play,
  Route,
  Timer,
  TrendingUp,
} from 'lucide-react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {MetricTile} from '../components/MetricTile';
import {
  completeRecording,
  createRecording,
  initializeRunDatabase,
  insertRecordingPoint,
} from '../services/runDatabase';
import {
  startBackgroundLocationTracking,
  stopBackgroundLocationTracking,
} from '../services/backgroundLocationService';
import {
  startForegroundTrackingService,
  stopForegroundTrackingService,
} from '../services/foregroundTrackingService';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {
  addTrackPoint,
  setPermissionError,
  startRecording,
  stopRecording,
  updateElapsed,
} from '../store/recordingSlice';
import type {TrailPoint} from '../types/location';
import {
  formatDistance,
  formatDuration,
  positiveElevationGainMeters,
  shouldKeepTrailPoint,
} from '../utils/geo';

const DEFAULT_REGION = {
  latitude: 37.78825,
  longitude: -122.4324,
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

function pointFromPosition(position: GeoPosition): TrailPoint {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    altitude: position.coords.altitude ?? null,
    accuracy: position.coords.accuracy ?? null,
    speed: position.coords.speed ?? null,
    heading: position.coords.heading ?? null,
    timestamp: position.timestamp,
  };
}

async function requestLocationPermissions(): Promise<boolean> {
  if (Platform.OS === 'ios') {
    const status = await Geolocation.requestAuthorization('always');
    return status === 'granted';
  }

  const permissions = [
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
  ];

  if (Number(Platform.Version) >= 29) {
    permissions.push(PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION);
  }

  if (Number(Platform.Version) >= 33) {
    permissions.push(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
  }

  const results = await PermissionsAndroid.requestMultiple(permissions);
  return (
    results[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
    PermissionsAndroid.RESULTS.GRANTED
  );
}

export function RecordScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const recording = useAppSelector(state => state.recording);
  const [isBusy, setIsBusy] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const lastPointRef = useRef<TrailPoint | null>(null);
  const activeRecordingIdRef = useRef<string | null>(null);
  const sequenceRef = useRef(0);
  const polylineRef = useRef<React.ElementRef<typeof Polyline> | null>(null);

  const mapCoordinates = useMemo(
    () =>
      recording.trailTail.map(point => ({
        latitude: point.latitude,
        longitude: point.longitude,
      })),
    [recording.trailTail],
  );

  const currentRegion = useMemo(() => {
    const latestPoint = recording.lastPoint;
    if (!latestPoint) {
      return DEFAULT_REGION;
    }

    return {
      latitude: latestPoint.latitude,
      longitude: latestPoint.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    };
  }, [recording.lastPoint]);

  useEffect(() => {
    activeRecordingIdRef.current = recording.activeRecordingId;
    lastPointRef.current = recording.lastPoint;
    sequenceRef.current = recording.sequence;
  }, [recording.activeRecordingId, recording.lastPoint, recording.sequence]);

  useEffect(() => {
    if (!recording.isTracking || !recording.startedAt) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      dispatch(updateElapsed(Date.now() - recording.startedAt!));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [dispatch, recording.isTracking, recording.startedAt]);

  useEffect(() => {
    polylineRef.current?.setNativeProps?.({coordinates: mapCoordinates});
  }, [mapCoordinates]);

  const persistPoint = useCallback(
    (point: TrailPoint, distanceFromPreviousMeters: number) => {
      const recordingId = activeRecordingIdRef.current;
      if (!recordingId) {
        return;
      }

      insertRecordingPoint({
        ...point,
        recordingId,
        sequence: sequenceRef.current,
        distanceFromPreviousMeters,
      }).catch(error => {
        setStorageError(error instanceof Error ? error.message : String(error));
      });
    },
    [],
  );

  const handleTrailPoint = useCallback(
    (point: TrailPoint) => {
      const previousPoint = lastPointRef.current;
      const {keep, distanceMeters} = shouldKeepTrailPoint(point, previousPoint);

      if (!keep) {
        return;
      }

      const elevationGainMeters = positiveElevationGainMeters(
        previousPoint,
        point,
      );
      sequenceRef.current += 1;
      lastPointRef.current = point;

      dispatch(
        addTrackPoint({
          point,
          distanceFromPreviousMeters: distanceMeters,
          elevationGainMeters,
        }),
      );
      persistPoint(point, distanceMeters);
    },
    [dispatch, persistPoint],
  );

  const beginTracking = useCallback(async () => {
    setIsBusy(true);
    setStorageError(null);

    try {
      const hasPermission = await requestLocationPermissions();
      if (!hasPermission) {
        dispatch(
          setPermissionError(
            'Location permission is required to record a run.',
          ),
        );
        return;
      }

      await initializeRunDatabase();
      const startedAt = Date.now();
      const recordingId = 'run-' + startedAt;
      await createRecording(recordingId, startedAt);

      activeRecordingIdRef.current = recordingId;
      sequenceRef.current = 0;
      lastPointRef.current = null;
      dispatch(startRecording({id: recordingId, startedAt}));

      await startForegroundTrackingService();
      await startBackgroundLocationTracking(handleTrailPoint);

      watchIdRef.current = Geolocation.watchPosition(
        position => handleTrailPoint(pointFromPosition(position)),
        error => dispatch(setPermissionError(error.message)),
        {
          enableHighAccuracy: true,
          distanceFilter: 2,
          interval: 2000,
          fastestInterval: 1000,
          showsBackgroundLocationIndicator: true,
        },
      );
    } catch (error) {
      dispatch(
        setPermissionError(
          error instanceof Error ? error.message : String(error),
        ),
      );
    } finally {
      setIsBusy(false);
    }
  }, [dispatch, handleTrailPoint]);

  const endTracking = useCallback(async () => {
    setIsBusy(true);

    try {
      if (watchIdRef.current !== null) {
        Geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }

      await stopBackgroundLocationTracking();
      await stopForegroundTrackingService();

      if (recording.activeRecordingId) {
        await completeRecording({
          recordingId: recording.activeRecordingId,
          endedAt: Date.now(),
          durationMs: recording.elapsedMs,
          distanceMeters: recording.distanceMeters,
          elevationGainMeters: recording.elevationGainMeters,
        });
      }

      dispatch(stopRecording());
    } catch (error) {
      dispatch(
        setPermissionError(
          error instanceof Error ? error.message : String(error),
        ),
      );
    } finally {
      setIsBusy(false);
    }
  }, [dispatch, recording]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Box flex={1} padding="$5" paddingBottom="$8">
        <VStack flex={1} space="lg">
          <HStack alignItems="center" justifyContent="space-between">
            <VStack space="xs">
              <Text color="$mutedInk" fontSize="$sm" fontWeight="$600">
                Outdoor session
              </Text>
              <Heading color="$ink" size="2xl">
                Record
              </Heading>
            </VStack>
            <Box
              width={44}
              height={44}
              alignItems="center"
              justifyContent="center"
              borderRadius={8}
              backgroundColor="$mint"
            >
              <MapPinned size={22} color="#506C4A" />
            </Box>
          </HStack>

          <Box
            height={360}
            borderRadius={8}
            overflow="hidden"
            backgroundColor="$oat"
          >
            <MapView
              provider={PROVIDER_GOOGLE}
              style={StyleSheet.absoluteFillObject}
              initialRegion={DEFAULT_REGION}
              region={currentRegion}
              showsUserLocation
              followsUserLocation={recording.isTracking}
              showsMyLocationButton
            >
              {mapCoordinates.length > 1 ? (
                <Polyline
                  ref={polylineRef}
                  coordinates={mapCoordinates}
                  strokeColor="#B65B3A"
                  strokeWidth={5}
                  lineCap="round"
                  lineJoin="round"
                />
              ) : null}
            </MapView>
          </Box>

          <HStack space="sm">
            <MetricTile
              icon={Timer}
              label="Time"
              value={formatDuration(recording.elapsedMs)}
              tone="#465764"
            />
            <MetricTile
              icon={Route}
              label="Distance"
              value={formatDistance(recording.distanceMeters)}
              tone="#B65B3A"
            />
            <MetricTile
              icon={TrendingUp}
              label="Elevation"
              value={String(Math.round(recording.elevationGainMeters)) + ' m'}
              tone="#506C4A"
            />
          </HStack>

          <Button
            minHeight={54}
            borderRadius={8}
            backgroundColor={recording.isTracking ? '$clay' : '$ink'}
            isDisabled={isBusy}
            onPress={recording.isTracking ? endTracking : beginTracking}
          >
            {recording.isTracking ? (
              <Pause size={20} color="#FFFCF7" />
            ) : (
              <Play size={20} color="#FFFCF7" />
            )}
            <ButtonText color="$paper" marginLeft="$2">
              {recording.isTracking ? 'Stop tracking' : 'Start tracking'}
            </ButtonText>
          </Button>

          {recording.permissionError || storageError ? (
            <Box borderRadius={8} backgroundColor="$paper" padding="$4">
              <Text color="$clay" fontSize="$sm" fontWeight="$700">
                {recording.permissionError ?? storageError}
              </Text>
            </Box>
          ) : null}
        </VStack>
      </Box>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F3EE',
  },
});
