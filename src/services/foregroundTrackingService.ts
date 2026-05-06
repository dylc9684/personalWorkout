import {Platform} from 'react-native';
import ForegroundService from 'react-native-foreground-service';

const TASK_NAME = 'PersonalWorkoutLocationTask';
const NOTIFICATION_ID = 4721;

export function registerForegroundTrackingTask(): void {
  if (Platform.OS !== 'android') {
    return;
  }

  ForegroundService.registerForegroundTask(TASK_NAME, async () => undefined);
}

export async function startForegroundTrackingService(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }

  await ForegroundService.startService({
    id: NOTIFICATION_ID,
    title: 'Personal Workout',
    message: 'Recording your run',
    icon: 'ic_launcher',
    visibility: 'public',
    importance: 'high',
    number: '1',
    button: false,
  });

  await ForegroundService.runTask({
    taskName: TASK_NAME,
    delay: 0,
    loopDelay: 30000,
    onLoop: true,
  });
}

export async function stopForegroundTrackingService(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }

  await ForegroundService.stopServiceAll();
}
