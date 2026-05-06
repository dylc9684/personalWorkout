import React, {useMemo} from 'react';
import {ScrollView} from 'react-native';
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  Heading,
  Progress,
  ProgressFilledTrack,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import {
  Activity,
  CalendarDays,
  Check,
  Dumbbell,
  Flame,
  Plus,
  Timer,
} from 'lucide-react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {MetricTile} from '../components/MetricTile';
import {WorkoutCard} from '../components/WorkoutCard';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {completeWorkout, selectWorkout} from '../store/workoutSlice';

export function WorkoutScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const {selectedWorkoutId, weeklyGoal, workouts} = useAppSelector(
    state => state.workout,
  );
  const selectedWorkout = workouts.find(item => item.id === selectedWorkoutId);
  const completedCount = workouts.filter(
    item => item.status === 'complete',
  ).length;
  const activeMinutes = workouts.reduce(
    (total, workout) =>
      workout.status === 'complete' ? total + workout.durationMinutes : total,
    0,
  );
  const goalProgress = Math.min(100, (completedCount / weeklyGoal) * 100);

  const nextExercise = useMemo(
    () => selectedWorkout?.exercises[0] ?? 'Choose a workout',
    [selectedWorkout],
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#F6F3EE'}}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <Box padding="$5" paddingBottom="$8">
          <VStack space="xl">
            <HStack alignItems="center" justifyContent="space-between">
              <VStack space="xs">
                <Text color="$mutedInk" fontSize="$sm" fontWeight="$600">
                  Today
                </Text>
                <Heading color="$ink" size="2xl">
                  Personal Workout
                </Heading>
              </VStack>
              <Button
                width={44}
                height={44}
                borderRadius={8}
                backgroundColor="$ink"
                accessibilityLabel="Add workout"
              >
                <Plus size={20} color="#FFFCF7" />
              </Button>
            </HStack>

            <Box
              borderRadius={8}
              backgroundColor="$ink"
              padding="$5"
              minHeight={220}
            >
              <VStack space="lg">
                <HStack alignItems="center" justifyContent="space-between">
                  <HStack alignItems="center" space="sm">
                    <Dumbbell size={22} color="#DDE8D5" />
                    <Text color="$mint" fontWeight="$700">
                      Current session
                    </Text>
                  </HStack>
                  <Text color="$oat" fontSize="$sm">
                    {selectedWorkout?.durationMinutes ?? 0} min
                  </Text>
                </HStack>

                <VStack space="sm">
                  <Heading color="$paper" size="xl">
                    {selectedWorkout?.title ?? 'No workout selected'}
                  </Heading>
                  <Text color="$oat" fontSize="$md">
                    {selectedWorkout?.focus ?? 'Pick a plan to get started.'}
                  </Text>
                </VStack>

                <Divider backgroundColor="$steel" />

                <HStack alignItems="center" justifyContent="space-between">
                  <VStack space="xs" flex={1}>
                    <Text color="$oat" fontSize="$sm">
                      Next up
                    </Text>
                    <Text color="$paper" fontSize="$lg" fontWeight="$700">
                      {nextExercise}
                    </Text>
                  </VStack>
                  <Button
                    borderRadius={8}
                    backgroundColor="$clay"
                    isDisabled={!selectedWorkout}
                    onPress={() =>
                      selectedWorkout &&
                      dispatch(completeWorkout(selectedWorkout.id))
                    }
                  >
                    <Check size={18} color="#FFFCF7" />
                    <ButtonText color="$paper" marginLeft="$2">
                      Finish
                    </ButtonText>
                  </Button>
                </HStack>
              </VStack>
            </Box>

            <VStack space="md">
              <HStack alignItems="center" justifyContent="space-between">
                <Text color="$ink" fontSize="$lg" fontWeight="$700">
                  Weekly progress
                </Text>
                <Text color="$mutedInk" fontSize="$sm">
                  {completedCount}/{weeklyGoal} sessions
                </Text>
              </HStack>
              <Progress value={goalProgress} size="md">
                <ProgressFilledTrack backgroundColor="$moss" />
              </Progress>
            </VStack>

            <HStack space="sm">
              <MetricTile
                icon={Flame}
                label="Streak"
                value="6 days"
                tone="#B65B3A"
              />
              <MetricTile
                icon={Timer}
                label="Logged"
                value={`${activeMinutes}m`}
                tone="#465764"
              />
              <MetricTile
                icon={Activity}
                label="Readiness"
                value="82%"
                tone="#506C4A"
              />
            </HStack>

            <VStack space="md">
              <HStack alignItems="center" justifyContent="space-between">
                <HStack alignItems="center" space="sm">
                  <CalendarDays size={20} color="#1F2520" />
                  <Text color="$ink" fontSize="$lg" fontWeight="$700">
                    Training plan
                  </Text>
                </HStack>
                <Text color="$mutedInk" fontSize="$sm">
                  This week
                </Text>
              </HStack>

              {workouts.map(workout => (
                <WorkoutCard
                  key={workout.id}
                  workout={workout}
                  isSelected={workout.id === selectedWorkoutId}
                  onPress={() => dispatch(selectWorkout(workout.id))}
                />
              ))}
            </VStack>
          </VStack>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}
