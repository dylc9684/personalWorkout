import React from 'react';
import {Box, Text, VStack} from '@gluestack-ui/themed';
import type {LucideIcon} from 'lucide-react-native';

type MetricTileProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: string;
};

export function MetricTile({
  icon: Icon,
  label,
  value,
  tone,
}: MetricTileProps): React.JSX.Element {
  return (
    <Box
      flex={1}
      minHeight={96}
      borderRadius={8}
      backgroundColor="$paper"
      borderWidth={1}
      borderColor="$oat"
      padding="$3"
    >
      <VStack space="sm">
        <Icon size={22} color={tone} strokeWidth={2} />
        <Text color="$mutedInk" fontSize="$sm">
          {label}
        </Text>
        <Text color="$ink" fontSize="$xl" fontWeight="$700">
          {value}
        </Text>
      </VStack>
    </Box>
  );
}
