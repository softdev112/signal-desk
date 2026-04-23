import { StyleSheet, Text, View } from 'react-native';

import type { IncidentSeverity } from '../features/incidents/types';
import { severityColors } from '../theme';
import { formatLabel } from '../utils/format';

type SeverityBadgeProps = {
  severity: IncidentSeverity;
};

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const colors = severityColors[severity];

  return (
    <View style={[styles.badge, { backgroundColor: colors.surface }]}>
      <Text style={[styles.label, { color: colors.text }]}>{formatLabel(severity)}</Text>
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
