import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Incident } from '../features/incidents/types';
import { palette } from '../theme';
import { formatLabel, formatRelativeTime } from '../utils/format';
import { SeverityBadge } from './SeverityBadge';
import { StatusBadge } from './StatusBadge';

type IncidentCardProps = {
  incident: Incident;
  onPress: () => void;
  selected: boolean;
};

export function IncidentCard({ incident, onPress, selected }: IncidentCardProps) {
  return (
    <Pressable onPress={onPress} style={[styles.card, selected && styles.cardSelected]}>
      <View style={styles.headerRow}>
        <Text style={styles.id}>{incident.id}</Text>
        <Text style={styles.updatedAt}>{formatRelativeTime(incident.updatedAt)}</Text>
      </View>

      <Text style={styles.title}>{incident.title}</Text>
      <Text numberOfLines={2} style={styles.summary}>
        {incident.summary}
      </Text>

      <View style={styles.badgesRow}>
        <SeverityBadge severity={incident.severity} />
        <StatusBadge status={incident.status} />
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{formatLabel(incident.team)}</Text>
        <Text style={styles.metaDot}>•</Text>
        <Text style={styles.metaText}>{incident.owner}</Text>
        <Text style={styles.metaDot}>•</Text>
        <Text style={styles.metaText}>{incident.releaseTag}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 22,
    borderWidth: 1,
    gap: 12,
    padding: 18,
  },
  cardSelected: {
    borderColor: palette.accent,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 24,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  id: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  updatedAt: {
    color: palette.textMuted,
    fontSize: 12,
  },
  title: {
    color: palette.textStrong,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 23,
  },
  summary: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaText: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
  metaDot: {
    color: palette.borderStrong,
    fontSize: 12,
  },
});
