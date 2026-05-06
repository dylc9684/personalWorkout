import React, {useMemo, useState} from 'react';
import {Pressable} from 'react-native';
import {Box, HStack, Text, VStack} from '@gluestack-ui/themed';
import {Activity, Dumbbell, MapPinned, User} from 'lucide-react-native';

import {ActivitiesScreen} from '../screens/ActivitiesScreen';
import {ProfileScreen} from '../screens/ProfileScreen';
import {RecordScreen} from '../screens/RecordScreen';
import {WorkoutScreen} from '../screens/WorkoutScreen';

type TabId = 'workout' | 'record' | 'activities' | 'profile';

type TabItem = {
  id: TabId;
  label: string;
  icon: typeof Dumbbell;
};

const tabs: TabItem[] = [
  {id: 'workout', label: 'Workout', icon: Dumbbell},
  {id: 'record', label: 'Record', icon: MapPinned},
  {id: 'activities', label: 'Activities', icon: Activity},
  {id: 'profile', label: 'Profile', icon: User},
];

export function MainTabs(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<TabId>('workout');

  const ActiveScreen = useMemo(() => {
    if (activeTab === 'record') {
      return RecordScreen;
    }
    if (activeTab === 'activities') {
      return ActivitiesScreen;
    }
    if (activeTab === 'profile') {
      return ProfileScreen;
    }
    return WorkoutScreen;
  }, [activeTab]);

  return (
    <Box flex={1} backgroundColor="$appBackground">
      <Box flex={1}>
        <ActiveScreen />
      </Box>
      <Box
        borderTopWidth={1}
        borderTopColor="$oat"
        backgroundColor="$paper"
        paddingHorizontal="$4"
        paddingTop="$2"
        paddingBottom="$4"
      >
        <HStack alignItems="center" justifyContent="space-between">
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <Pressable
                key={tab.id}
                accessibilityRole="tab"
                accessibilityState={{selected: isActive}}
                onPress={() => setActiveTab(tab.id)}
                style={{flex: 1}}
              >
                <VStack alignItems="center" space="xs" paddingVertical="$2">
                  <Box
                    width={44}
                    height={34}
                    alignItems="center"
                    justifyContent="center"
                    borderRadius={8}
                    backgroundColor={isActive ? '$mint' : 'transparent'}
                  >
                    <Icon
                      size={22}
                      color={isActive ? '#506C4A' : '#62685F'}
                      strokeWidth={2.2}
                    />
                  </Box>
                  <Text
                    color={isActive ? '$ink' : '$mutedInk'}
                    fontSize="$xs"
                    fontWeight={isActive ? '$700' : '$600'}
                  >
                    {tab.label}
                  </Text>
                </VStack>
              </Pressable>
            );
          })}
        </HStack>
      </Box>
    </Box>
  );
}
