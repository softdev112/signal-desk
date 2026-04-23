import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  clearFilters,
  selectFilters,
  setQuery,
  setSeverityFilter,
  setStatusFilter,
  setTeamFilter,
} from "../features/filters/filtersSlice";
import {
  incidentSeverities,
  incidentStatuses,
  incidentTeams,
  type IncidentSeverity,
  type IncidentStatus,
  type IncidentTeam,
} from "../features/incidents/types";
import { palette } from "../theme";
import { formatLabel } from "../utils/format";

type FilterValue<T extends string> = T | "all";

type FilterGroupProps<T extends string> = {
  label: string;
  onChange: (next: FilterValue<T>) => void;
  options: readonly T[];
  value: FilterValue<T>;
};

function FilterGroup<T extends string>({
  label,
  onChange,
  options,
  value,
}: FilterGroupProps<T>) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupLabel}>{label}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.groupRow}
      >
        <FilterChip
          active={value === "all"}
          label="All"
          onPress={() => onChange("all")}
        />
        {options.map((option) => (
          <FilterChip
            key={option}
            active={value === option}
            label={formatLabel(option)}
            onPress={() => onChange(option)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

type FilterChipProps = {
  active: boolean;
  label: string;
  onPress: () => void;
};

function FilterChip({ active, label, onPress }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
    >
      <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function FilterBar() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>Filters</Text>
          <Text style={styles.subtitle}>
            Keep the queue readable without burying the main state.
          </Text>
        </View>
        <Pressable
          onPress={() => dispatch(clearFilters())}
          style={styles.clearButton}
        >
          <Text style={styles.clearButtonLabel}>Reset</Text>
        </Pressable>
      </View>

      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={(value) => dispatch(setQuery(value))}
        placeholder="Search by ID or title"
        placeholderTextColor={palette.textMuted}
        style={styles.searchInput}
        value={filters.query}
      />

      <FilterGroup<IncidentStatus>
        label="Status"
        onChange={(next) => dispatch(setStatusFilter(next))}
        options={incidentStatuses}
        value={filters.status}
      />
      <FilterGroup<IncidentSeverity>
        label="Severity"
        onChange={(next) => dispatch(setSeverityFilter(next))}
        options={incidentSeverities}
        value={filters.severity}
      />
      <FilterGroup<IncidentTeam>
        label="Team"
        onChange={(next) => dispatch(setTeamFilter(next))}
        options={incidentTeams}
        value={filters.team}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: 18,
    padding: 20,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 1,
    shadowRadius: 32,
  },
  headerRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  headerCopy: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
  },
  title: {
    color: palette.textStrong,
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  clearButton: {
    alignSelf: "flex-start",
    backgroundColor: palette.surfaceMuted,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  clearButtonLabel: {
    color: palette.textStrong,
    fontSize: 13,
    fontWeight: "600",
  },
  searchInput: {
    backgroundColor: palette.surfaceMuted,
    borderColor: palette.border,
    borderRadius: 16,
    borderWidth: 1,
    color: palette.textStrong,
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  group: {
    gap: 10,
  },
  groupLabel: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  groupRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: palette.surfaceMuted,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  chipActive: {
    backgroundColor: palette.hero,
    borderColor: palette.hero,
  },
  chipLabel: {
    color: palette.textStrong,
    fontSize: 13,
    fontWeight: "600",
  },
  chipLabelActive: {
    color: palette.surface,
  },
});
