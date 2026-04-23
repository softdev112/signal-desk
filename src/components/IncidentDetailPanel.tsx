import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  incidentStatuses,
  type Incident,
  type IncidentStatus,
} from '../features/incidents/types';
import { palette } from '../theme';
import { formatDateTime, formatLabel } from '../utils/format';
import { SeverityBadge } from './SeverityBadge';
import { StatusBadge } from './StatusBadge';

type IncidentDetailPanelProps = {
  incident: Incident | null;
  isUpdating: boolean;
  onChangeStatus: (status: IncidentStatus) => void;
};

export function IncidentDetailPanel({
  incident,
  isUpdating,
  onChangeStatus,
}: IncidentDetailPanelProps) {
  if (!incident) {
    return (
      <View style={[styles.card, styles.emptyCard]}>
        <Text style={styles.emptyTitle}>Pick an incident</Text>
        <Text style={styles.emptyText}>
          Select something from the list to see the detail view and change the status.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <View style={styles.titleCopy}>
          <Text style={styles.kicker}>{incident.id}</Text>
          <Text style={styles.title}>{incident.title}</Text>
          <Text style={styles.summary}>{incident.summary}</Text>
        </View>
        <View style={styles.badgesRow}>
          <SeverityBadge severity={incident.severity} />
          <StatusBadge status={incident.status} />
        </View>
      </View>

      <View style={styles.metaGrid}>
        <MetaItem label="Team" value={formatLabel(incident.team)} />
        <MetaItem label="Owner" value={incident.owner} />
        <MetaItem label="Source" value={formatLabel(incident.source)} />
        <MetaItem label="Release" value={incident.releaseTag} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Impact</Text>
        <Text style={styles.bodyText}>{incident.impact}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Status</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statusRow}>
          {incidentStatuses.map((status) => {
            const active = status === incident.status;

            return (
              <Pressable
                key={status}
                disabled={active || isUpdating}
                onPress={() => onChangeStatus(status)}
                style={[styles.statusButton, active && styles.statusButtonActive]}
              >
                <Text style={[styles.statusButtonLabel, active && styles.statusButtonLabelActive]}>
                  {formatLabel(status)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activity</Text>
        <View style={styles.timeline}>
          {incident.activity.map((entry) => (
            <View key={entry.id} style={styles.timelineRow}>
              <View style={styles.timelineMarker} />
              <View style={styles.timelineCopy}>
                <View style={styles.timelineHeader}>
                  <Text style={styles.timelineLabel}>{entry.label}</Text>
                  <Text style={styles.timelineAt}>{formatDateTime(entry.at)}</Text>
                </View>
                <Text style={styles.timelineMeta}>{entry.actor}</Text>
                <Text style={styles.timelineNote}>{entry.note}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

type MetaItemProps = {
  label: string;
  value: string;
};

function MetaItem({ label, value }: MetaItemProps) {
  return (
    <View style={styles.metaItem}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 28,
    borderWidth: 1,
    gap: 24,
    padding: 24,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 1,
    shadowRadius: 32,
  },
  emptyCard: {
    justifyContent: 'center',
    minHeight: 420,
  },
  emptyTitle: {
    color: palette.textStrong,
    fontSize: 20,
    fontWeight: '700',
  },
  emptyText: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    maxWidth: 320,
  },
  titleRow: {
    gap: 18,
  },
  titleCopy: {
    gap: 8,
  },
  kicker: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  title: {
    color: palette.textStrong,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
  },
  summary: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 24,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  metaItem: {
    backgroundColor: palette.surfaceMuted,
    borderRadius: 18,
    minWidth: 140,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  metaLabel: {
    color: palette.textMuted,
    fontSize: 12,
    marginBottom: 4,
  },
  metaValue: {
    color: palette.textStrong,
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: palette.textStrong,
    fontSize: 16,
    fontWeight: '700',
  },
  bodyText: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 24,
  },
  statusRow: {
    gap: 10,
    paddingRight: 8,
  },
  statusButton: {
    backgroundColor: palette.surfaceMuted,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  statusButtonActive: {
    backgroundColor: palette.hero,
    borderColor: palette.hero,
  },
  statusButtonLabel: {
    color: palette.textStrong,
    fontSize: 14,
    fontWeight: '600',
  },
  statusButtonLabelActive: {
    color: palette.surface,
  },
  timeline: {
    gap: 14,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
  },
  timelineMarker: {
    backgroundColor: palette.accent,
    borderRadius: 999,
    height: 10,
    marginTop: 6,
    width: 10,
  },
  timelineCopy: {
    borderBottomColor: palette.border,
    borderBottomWidth: 1,
    flex: 1,
    paddingBottom: 14,
  },
  timelineHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  timelineLabel: {
    color: palette.textStrong,
    fontSize: 14,
    fontWeight: '700',
  },
  timelineAt: {
    color: palette.textMuted,
    fontSize: 12,
  },
  timelineMeta: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  timelineNote: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
});
