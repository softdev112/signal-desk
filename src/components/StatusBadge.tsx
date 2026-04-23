import { StyleSheet, Text, View } from 'react-native';

import type { IncidentStatus } from '../features/incidents/types';
import { statusColors } from '../theme';
import { formatLabel } from '../utils/format';

type StatusBadgeProps = {
  status: IncidentStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const colors = statusColors[status];

  return (
    <View style={[styles.badge, { backgroundColor: colors.surface }]}>
      <Text style={[styles.label, { color: colors.text }]}>{formatLabel(status)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
