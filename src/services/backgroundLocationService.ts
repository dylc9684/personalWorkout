import BackgroundGeolocation, {
  Config,
  DesiredAccuracy,
  Location,
  Subscription,
} from 'react-native-background-geolocation';

import type {TrailPoint} from '../types/location';

let isReady = false;
let locationSubscription: Subscription | null = null;

const backgroundConfig: Config = {
  geolocation: {
    desiredAccuracy: DesiredAccuracy.High,
    distanceFilter: 3,
    pausesLocationUpdatesAutomatically: false,
  },
  app: {
    stopOnTerminate: false,
    startOnBoot: true,
    notification: {
      title: 'Personal Workout',
      text: 'Recording your run',
    },
  },
};

function toTrailPoint(location: Location): TrailPoint {
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    altitude: location.coords.altitude ?? null,
    accuracy: location.coords.accuracy ?? null,
    speed: location.coords.speed ?? null,
    heading: location.coords.heading ?? null,
    timestamp: new Date(location.timestamp).getTime(),
  };
}

export async function startBackgroundLocationTracking(
  onPoint: (point: TrailPoint) => void,
): Promise<void> {
  locationSubscription?.remove();
  locationSubscription = BackgroundGeolocation.onLocation(location => {
    onPoint(toTrailPoint(location));
  });

  if (!isReady) {
    await BackgroundGeolocation.ready(backgroundConfig);
    isReady = true;
  }

  await BackgroundGeolocation.start();
}

export async function stopBackgroundLocationTracking(): Promise<void> {
  locationSubscription?.remove();
  locationSubscription = null;
  await BackgroundGeolocation.stop();
}
