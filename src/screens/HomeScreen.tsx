import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { FilterBar } from '../components/FilterBar';
import { IncidentCard } from '../components/IncidentCard';
import { IncidentDetailPanel } from '../components/IncidentDetailPanel';
import { ReleaseHealthCard } from '../components/ReleaseHealthCard';
import {
  clearIncidentError,
  loadIncidents,
  saveIncidentStatus,
  selectIncidentsState,
} from '../features/incidents/incidentsSlice';
import { queueFailedSync } from '../features/incidents/mockApi';
import { selectFilteredIncidents, selectReleaseHealth } from '../features/incidents/selectors';
import { palette } from '../theme';
import { formatRelativeTime } from '../utils/format';

export function HomeScreen() {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isWide = width >= 1080;
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const incidents = useAppSelector(selectFilteredIncidents);
  const health = useAppSelector(selectReleaseHealth);
  const { error, isRefreshing, lastSyncedAt, status, updatingById } =
    useAppSelector(selectIncidentsState);

  useEffect(() => {
    void dispatch(loadIncidents());
  }, [dispatch]);

  useEffect(() => {
    if (!incidents.length) {
      setSelectedIncidentId(null);
      setIsDetailOpen(false);
      return;
    }

    const hasSelectedIncident = incidents.some((incident) => incident.id === selectedIncidentId);

    if (isWide && !hasSelectedIncident) {
      setSelectedIncidentId(incidents[0].id);
      return;
    }

    if (!hasSelectedIncident) {
      setSelectedIncidentId(null);
      setIsDetailOpen(false);
    }
  }, [incidents, isWide, selectedIncidentId]);

  const selectedIncident =
    incidents.find((incident) => incident.id === selectedIncidentId) ??
    (isWide ? incidents[0] ?? null : null);

  const titleMeta = lastSyncedAt ? `Last sync ${formatRelativeTime(lastSyncedAt)}` : 'Waiting for first sync';
  const isLoading = status === 'loading' && !incidents.length;
  const isSavingSelection = selectedIncident ? Boolean(updatingById[selectedIncident.id]) : false;

  const handleRefresh = () => {
    void dispatch(loadIncidents());
  };

  const handleSimulatedError = () => {
    queueFailedSync();
    void dispatch(loadIncidents());
  };

  const handleStatusChange = (nextStatus: 'open' | 'investigating' | 'blocked' | 'resolved') => {
    if (!selectedIncident) {
      return;
    }

    void dispatch(saveIncidentStatus({ id: selectedIncident.id, status: nextStatus }));
  };

  const handleIncidentPress = (incidentId: string) => {
    setSelectedIncidentId(incidentId);

    if (!isWide) {
      setIsDetailOpen(true);
    }
  };

  const scrollPaddingTop = isWide ? 28 : Math.max(insets.top + 10, 18);
  const scrollPaddingBottom = isWide ? 28 : Math.max(insets.bottom + 8, 14);

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: scrollPaddingBottom,
            paddingTop: scrollPaddingTop,
          },
        ]}
        style={styles.screen}
      >
        <View style={styles.shell}>
          <View style={[styles.hero, isWide && styles.heroWide]}>
            <View style={styles.heroCopy}>
              <Text style={styles.eyebrow}>Signal Desk</Text>
              <Text style={styles.heroTitle}>A small release dashboard for triaging live incidents.</Text>
              <Text style={styles.heroText}>
                The goal here is simple. Keep the queue readable, make ownership obvious, and show whether the release is actually ready.
              </Text>
            </View>

            <View style={[styles.heroAside, isWide && styles.heroAsideWide]}>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatValue}>{incidents.length}</Text>
                <Text style={styles.heroStatLabel}>Visible incidents</Text>
              </View>
              <Text style={styles.heroMeta}>{titleMeta}</Text>
              <View style={styles.heroActions}>
                <ActionButton
                  disabled={isRefreshing}
                  label={isRefreshing ? 'Refreshing...' : 'Refresh'}
                  onPress={handleRefresh}
                  variant="light"
                />
                <ActionButton
                  disabled={isRefreshing}
                  label="Simulate failed sync"
                  onPress={handleSimulatedError}
                  variant="ghost"
                />
              </View>
            </View>
          </View>

          {!!error && (
            <Pressable onPress={() => dispatch(clearIncidentError())} style={styles.errorBanner}>
              <Text style={styles.errorBannerTitle}>Sync issue</Text>
              <Text style={styles.errorBannerText}>{error}</Text>
            </Pressable>
          )}

          <ReleaseHealthCard {...health} />
          <FilterBar />

          <View style={[styles.mainGrid, isWide && styles.mainGridWide]}>
            <View style={[styles.listPanel, isWide && styles.listPanelWide]}>
              <View style={styles.panelHeader}>
                <View>
                  <Text style={styles.panelTitle}>Incident Queue</Text>
                  <Text style={styles.panelSubtitle}>Sorted by severity first, then by recent activity.</Text>
                </View>
                {isRefreshing ? <ActivityIndicator color={palette.accent} /> : null}
              </View>

              {isLoading ? (
                <View style={styles.placeholderState}>
                  <ActivityIndicator color={palette.accent} size="large" />
                  <Text style={styles.placeholderTitle}>Loading incidents</Text>
                  <Text style={styles.placeholderText}>Pulling the first set of mock data into the store.</Text>
                </View>
              ) : incidents.length === 0 ? (
                <View style={styles.placeholderState}>
                  <Text style={styles.placeholderTitle}>Nothing matches these filters</Text>
                  <Text style={styles.placeholderText}>Try clearing a filter or searching for a different incident.</Text>
                </View>
              ) : (
                incidents.map((incident) => (
                  <IncidentCard
                    key={incident.id}
                    incident={incident}
                    onPress={() => handleIncidentPress(incident.id)}
                    selected={incident.id === selectedIncident?.id}
                  />
                ))
              )}
            </View>

            {isWide ? (
              <View style={[styles.detailPanel, styles.detailPanelWide]}>
                <IncidentDetailPanel
                  incident={selectedIncident}
                  isUpdating={isSavingSelection}
                  onChangeStatus={handleStatusChange}
                />
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        onRequestClose={() => setIsDetailOpen(false)}
        transparent
        visible={!isWide && isDetailOpen && !!selectedIncident}
      >
        <View style={styles.sheetOverlay}>
          <Pressable onPress={() => setIsDetailOpen(false)} style={styles.sheetBackdrop} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom + 16, 16) }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Incident Details</Text>
              <Pressable onPress={() => setIsDetailOpen(false)} style={styles.sheetCloseButton}>
                <Text style={styles.sheetCloseLabel}>Close</Text>
              </Pressable>
            </View>
            <ScrollView
              contentContainerStyle={styles.sheetScrollContent}
              showsVerticalScrollIndicator={false}
            >
              <IncidentDetailPanel
                incident={selectedIncident}
                isUpdating={isSavingSelection}
                onChangeStatus={handleStatusChange}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

type ActionButtonProps = {
  disabled?: boolean;
  label: string;
  onPress: () => void;
  variant: 'ghost' | 'light';
};

function ActionButton({ disabled, label, onPress, variant }: ActionButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.actionButton,
        variant === 'ghost' ? styles.actionButtonGhost : styles.actionButtonLight,
        disabled && styles.actionButtonDisabled,
      ]}
    >
      <Text
        style={[
          styles.actionButtonLabel,
          variant === 'ghost' ? styles.actionButtonLabelGhost : styles.actionButtonLabelLight,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: palette.background,
    flex: 1,
  },
  screen: {
    backgroundColor: palette.background,
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  shell: {
    alignSelf: 'center',
    gap: 18,
    maxWidth: 1320,
    width: '100%',
  },
  hero: {
    backgroundColor: palette.hero,
    borderRadius: 32,
    gap: 24,
    overflow: 'hidden',
    padding: 24,
  },
  heroWide: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroCopy: {
    flex: 1,
    gap: 10,
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: palette.surface,
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 40,
    maxWidth: 640,
  },
  heroText: {
    color: palette.heroText,
    fontSize: 15,
    lineHeight: 24,
    maxWidth: 620,
  },
  heroAside: {
    alignItems: 'flex-start',
    backgroundColor: palette.heroSoft,
    borderRadius: 24,
    gap: 14,
    padding: 18,
    width: '100%',
  },
  heroAsideWide: {
    maxWidth: 320,
  },
  heroStat: {
    gap: 4,
  },
  heroStatValue: {
    color: palette.surface,
    fontSize: 30,
    fontWeight: '700',
  },
  heroStatLabel: {
    color: palette.heroText,
    fontSize: 13,
  },
  heroMeta: {
    color: palette.heroText,
    fontSize: 13,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  actionButton: {
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  actionButtonLight: {
    backgroundColor: palette.surface,
  },
  actionButtonGhost: {
    backgroundColor: 'transparent',
    borderColor: palette.heroBorder,
    borderWidth: 1,
  },
  actionButtonDisabled: {
    opacity: 0.55,
  },
  actionButtonLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  actionButtonLabelLight: {
    color: palette.hero,
  },
  actionButtonLabelGhost: {
    color: palette.surface,
  },
  errorBanner: {
    backgroundColor: palette.roseSoft,
    borderColor: palette.rose,
    borderRadius: 20,
    borderWidth: 1,
    gap: 4,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  errorBannerTitle: {
    color: palette.rose,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  errorBannerText: {
    color: palette.textStrong,
    fontSize: 14,
    lineHeight: 20,
  },
  mainGrid: {
    gap: 18,
  },
  mainGridWide: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  listPanel: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 28,
    borderWidth: 1,
    gap: 14,
    padding: 20,
    width: '100%',
  },
  listPanelWide: {
    flex: 0.95,
  },
  detailPanel: {
    width: '100%',
  },
  detailPanelWide: {
    flex: 1.15,
  },
  sheetOverlay: {
    backgroundColor: 'rgba(15, 32, 52, 0.28)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheetBackdrop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: palette.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '88%',
    overflow: 'hidden',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 16,
  },
  sheetHandle: {
    alignSelf: 'center',
    backgroundColor: palette.borderStrong,
    borderRadius: 999,
    height: 5,
    marginBottom: 14,
    width: 54,
  },
  sheetHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sheetTitle: {
    color: palette.textStrong,
    fontSize: 18,
    fontWeight: '700',
  },
  sheetCloseButton: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sheetCloseLabel: {
    color: palette.textStrong,
    fontSize: 13,
    fontWeight: '700',
  },
  sheetScrollContent: {
    paddingBottom: 12,
  },
  panelHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  panelTitle: {
    color: palette.textStrong,
    fontSize: 20,
    fontWeight: '700',
  },
  panelSubtitle: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  placeholderState: {
    alignItems: 'center',
    backgroundColor: palette.surfaceMuted,
    borderRadius: 24,
    gap: 10,
    justifyContent: 'center',
    minHeight: 260,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  placeholderTitle: {
    color: palette.textStrong,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  placeholderText: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 340,
    textAlign: 'center',
  },
});
