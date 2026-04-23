import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '../../store/store';
import type { IncidentSeverity, IncidentStatus, IncidentTeam } from '../incidents/types';

export type FilterValue<T extends string> = T | 'all';

type FiltersState = {
  query: string;
  severity: FilterValue<IncidentSeverity>;
  status: FilterValue<IncidentStatus>;
  team: FilterValue<IncidentTeam>;
};

const initialState: FiltersState = {
  query: '',
  severity: 'all',
  status: 'all',
  team: 'all',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    clearFilters: () => initialState,
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    setSeverityFilter: (state, action: PayloadAction<FilterValue<IncidentSeverity>>) => {
      state.severity = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<FilterValue<IncidentStatus>>) => {
      state.status = action.payload;
    },
    setTeamFilter: (state, action: PayloadAction<FilterValue<IncidentTeam>>) => {
      state.team = action.payload;
    },
  },
});

export const { clearFilters, setQuery, setSeverityFilter, setStatusFilter, setTeamFilter } =
  filtersSlice.actions;

export const filtersReducer = filtersSlice.reducer;

export const selectFilters = (state: RootState) => state.filters;
