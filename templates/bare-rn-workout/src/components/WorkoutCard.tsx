import React from 'react';
import {Pressable} from 'react-native';
import {
  Badge,
  BadgeText,
  Box,
  HStack,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import {CheckCircle2, Circle, PlayCircle} from 'lucide-react-native';

import type {Workout, WorkoutStatus} from '../store/workoutSlice';

type WorkoutCardProps = {
  workout: Workout;
  isSelected: boolean;
  onPress: () => void;
};

const statusIcon: Record<WorkoutStatus, React.ElementType> = {
  active: PlayCircle,
  complete: CheckCircle2,
  planned: Circle,
};

const statusColor: Record<WorkoutStatus, string> = {
  active: '#B65B3A',
  complete: '#506C4A',
  planned: '#465764',
};

export function WorkoutCard({
  workout,
  isSelected,
  onPress,
}: WorkoutCardProps): React.JSX.Element {
  const Icon = statusIcon[workout.status];

  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Box
        borderRadius={8}
        borderWidth={1}
        borderColor={isSelected ? '$moss' : '$oat'}
        backgroundColor={isSelected ? '$mint' : '$paper'}
        padding="$4"
      >
        <HStack
          alignItems="flex-start"
          justifyContent="space-between"
          space="md"
        >
          <VStack flex={1} space="sm">
            <HStack alignItems="center" space="sm">
              <Icon size={20} color={statusColor[workout.status]} />
              <Text color="$ink" fontSize="$lg" fontWeight="$700">
                {workout.title}
              </Text>
            </HStack>
            <Text color="$mutedInk" fontSize="$sm">
              {workout.focus}
            </Text>
            <Text color="$steel" fontSize="$sm">
              {workout.exercises.join(' • ')}
            </Text>
          </VStack>
          <Badge
            borderRadius={6}
            backgroundColor={isSelected ? '$moss' : '$oat'}
            minWidth={72}
            justifyContent="center"
          >
            <BadgeText color={isSelected ? '$paper' : '$ink'} fontSize="$xs">
              {workout.durationMinutes} min
            </BadgeText>
          </Badge>
        </HStack>
      </Box>
    </Pressable>
  );
}
