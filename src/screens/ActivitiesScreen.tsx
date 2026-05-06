import React from 'react';
import {ScrollView} from 'react-native';
import {Box, HStack, Heading, Text, VStack} from '@gluestack-ui/themed';
import {
  Activity,
  Bike,
  Footprints,
  HeartPulse,
  Timer,
} from 'lucide-react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {MetricTile} from '../components/MetricTile';
import {useAppSelector} from '../store/hooks';

const recentActivities = [
  {
    id: 'tempo-run',
    title: 'Tempo Run',
    detail: 'Zone 3 effort around the park loop',
    metric: '31 min',
    icon: Footprints,
    tone: '#B65B3A',
  },
  {
    id: 'recovery-ride',
    title: 'Recovery Ride',
    detail: 'Easy cadence, low resistance spin',
    metric: '44 min',
    icon: Bike,
    tone: '#465764',
  },
  {
    id: 'mobility',
    title: 'Mobility Flow',
    detail: 'Hips, hamstrings, and breath work',
    metric: '18 min',
    icon: Activity,
    tone: '#506C4A',
  },
];

export function ActivitiesScreen(): React.JSX.Element {
  const workouts = useAppSelector(state => state.workout.workouts);
  const completedSessions = workouts.filter(
    workout => workout.status === 'complete',
  ).length;

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#F6F3EE'}}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <Box padding="$5" paddingBottom="$8">
          <VStack space="xl">
            <VStack space="xs">
              <Text color="$mutedInk" fontSize="$sm" fontWeight="$600">
                Movement log
              </Text>
              <Heading color="$ink" size="2xl">
                Activities
              </Heading>
            </VStack>

            <HStack space="sm">
              <MetricTile
                icon={HeartPulse}
                label="Effort"
                value="74%"
                tone="#B65B3A"
              />
              <MetricTile
                icon={Timer}
                label="Minutes"
                value="93m"
                tone="#465764"
              />
              <MetricTile
                icon={Activity}
                label="Sessions"
                value={String(completedSessions + recentActivities.length)}
                tone="#506C4A"
              />
            </HStack>

            <VStack space="md">
              <Text color="$ink" fontSize="$lg" fontWeight="$700">
                Recent activity
              </Text>
              {recentActivities.map(item => {
                const Icon = item.icon;
                return (
                  <Box
                    key={item.id}
                    borderRadius={8}
                    borderWidth={1}
                    borderColor="$oat"
                    backgroundColor="$paper"
                    padding="$4"
                  >
                    <HStack alignItems="center" justifyContent="space-between">
                      <HStack alignItems="center" flex={1} space="md">
                        <Box
                          width={42}
                          height={42}
                          alignItems="center"
                          justifyContent="center"
                          borderRadius={8}
                          backgroundColor="$mint"
                        >
                          <Icon size={21} color={item.tone} />
                        </Box>
                        <VStack flex={1} space="xs">
                          <Text color="$ink" fontSize="$md" fontWeight="$700">
                            {item.title}
                          </Text>
                          <Text color="$mutedInk" fontSize="$sm">
                            {item.detail}
                          </Text>
                        </VStack>
                      </HStack>
                      <Text color="$steel" fontSize="$sm" fontWeight="$700">
                        {item.metric}
                      </Text>
                    </HStack>
                  </Box>
                );
              })}
            </VStack>
          </VStack>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}
