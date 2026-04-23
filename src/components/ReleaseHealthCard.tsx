import { StyleSheet, Text, View } from 'react-native';

import { palette } from '../theme';

type ReleaseHealthCardProps = {
  reasons: string[];
  summary: string;
  tone: 'ready' | 'risk' | 'blocked';
  totalCount: number;
  unresolvedCount: number;
};

const toneStyles = {
  blocked: {
    accent: palette.rose,
    surface: palette.roseSoft,
    title: 'Blocked',
  },
  ready: {
    accent: palette.green,
    surface: palette.greenSoft,
    title: 'Ready',
  },
  risk: {
    accent: palette.amber,
    surface: palette.amberSoft,
    title: 'At Risk',
  },
} as const;

export function ReleaseHealthCard({
  reasons,
  summary,
  tone,
  totalCount,
  unresolvedCount,
}: ReleaseHealthCardProps) {
  const currentTone = toneStyles[tone];

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={styles.kicker}>Release Health</Text>
          <Text style={styles.summary}>{summary}</Text>
        </View>
        <View style={[styles.toneBadge, { backgroundColor: currentTone.surface }]}>
          <Text style={[styles.toneBadgeLabel, { color: currentTone.accent }]}>{currentTone.title}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <StatItem label="Open now" value={String(unresolvedCount)} />
        <StatItem label="Tracked" value={String(totalCount)} />
      </View>

      <View style={styles.reasonList}>
        {reasons.map((reason) => (
          <View key={reason} style={styles.reasonRow}>
            <View style={[styles.reasonDot, { backgroundColor: currentTone.accent }]} />
            <Text style={styles.reasonText}>{reason}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

type StatItemProps = {
  label: string;
  value: string;
};

function StatItem({ label, value }: StatItemProps) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: 20,
    padding: 20,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 1,
    shadowRadius: 32,
  },
  headerRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  headerCopy: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  kicker: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  summary: {
    color: palette.textStrong,
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 28,
    marginTop: 8,
  },
  toneBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  toneBadgeLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statItem: {
    backgroundColor: palette.surfaceMuted,
    borderRadius: 18,
    minWidth: 96,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  statValue: {
    color: palette.textStrong,
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    color: palette.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  reasonList: {
    gap: 12,
  },
  reasonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  reasonDot: {
    borderRadius: 999,
    height: 8,
    marginTop: 7,
    width: 8,
  },
  reasonText: {
    color: palette.textMuted,
    flex: 1,
    fontSize: 14,
    lineHeight: 22,
  },
});
