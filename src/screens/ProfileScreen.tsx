import React from 'react';
import {ScrollView} from 'react-native';
import {Box, HStack, Heading, Text, VStack} from '@gluestack-ui/themed';
import {
  Award,
  CalendarCheck,
  Dumbbell,
  Settings,
  Target,
} from 'lucide-react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {MetricTile} from '../components/MetricTile';
import {useAppSelector} from '../store/hooks';

export function ProfileScreen(): React.JSX.Element {
  const {weeklyGoal, workouts} = useAppSelector(state => state.workout);
  const completeCount = workouts.filter(
    item => item.status === 'complete',
  ).length;
  const totalMinutes = workouts.reduce(
    (sum, workout) => sum + workout.durationMinutes,
    0,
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
                  Athlete profile
                </Text>
                <Heading color="$ink" size="2xl">
                  Profile
                </Heading>
              </VStack>
              <Box
                width={44}
                height={44}
                alignItems="center"
                justifyContent="center"
                borderRadius={8}
                backgroundColor="$ink"
              >
                <Settings size={20} color="#FFFCF7" />
              </Box>
            </HStack>

            <Box borderRadius={8} backgroundColor="$ink" padding="$5">
              <HStack alignItems="center" space="md">
                <Box
                  width={58}
                  height={58}
                  alignItems="center"
                  justifyContent="center"
                  borderRadius={8}
                  backgroundColor="$mint"
                >
                  <Dumbbell size={26} color="#506C4A" />
                </Box>
                <VStack flex={1} space="xs">
                  <Heading color="$paper" size="lg">
                    Dylan Cheng
                  </Heading>
                  <Text color="$oat" fontSize="$sm">
                    Strength training, conditioning, and mobility
                  </Text>
                </VStack>
              </HStack>
            </Box>

            <HStack space="sm">
              <MetricTile
                icon={Target}
                label="Goal"
                value={String(weeklyGoal) + '/wk'}
                tone="#506C4A"
              />
              <MetricTile
                icon={Award}
                label="Done"
                value={String(completeCount)}
                tone="#B65B3A"
              />
              <MetricTile
                icon={CalendarCheck}
                label="Planned"
                value={String(totalMinutes) + 'm'}
                tone="#465764"
              />
            </HStack>

            <VStack space="md">
              <Text color="$ink" fontSize="$lg" fontWeight="$700">
                Preferences
              </Text>
              {[
                'Progressive overload',
                'Evening workouts',
                'Mobility on rest days',
              ].map(item => (
                <Box
                  key={item}
                  borderRadius={8}
                  borderWidth={1}
                  borderColor="$oat"
                  backgroundColor="$paper"
                  padding="$4"
                >
                  <Text color="$ink" fontSize="$md" fontWeight="$600">
                    {item}
                  </Text>
                </Box>
              ))}
            </VStack>
          </VStack>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}
