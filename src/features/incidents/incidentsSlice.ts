import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { RootState } from '../../store/store';
import { listIncidents, updateIncidentStatus } from './mockApi';
import type { Incident, IncidentStatus } from './types';

type LoadState = 'idle' | 'loading' | 'success' | 'failed';

type IncidentsState = {
  error: string | null;
  isRefreshing: boolean;
  items: Incident[];
  lastSyncedAt: string | null;
  status: LoadState;
  updatingById: Record<string, boolean>;
};

const initialState: IncidentsState = {
  error: null,
  isRefreshing: false,
  items: [],
  lastSyncedAt: null,
  status: 'idle',
  updatingById: {},
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong.';
}

export const loadIncidents = createAsyncThunk<Incident[], void, { rejectValue: string }>(
  'incidents/loadIncidents',
  async (_, { rejectWithValue }) => {
    try {
      return await listIncidents();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const saveIncidentStatus = createAsyncThunk<
  Incident,
  { id: string; status: IncidentStatus },
  { rejectValue: string }
>('incidents/saveIncidentStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    return await updateIncidentStatus(id, status);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const incidentsSlice = createSlice({
  name: 'incidents',
  initialState,
  reducers: {
    clearIncidentError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadIncidents.pending, (state) => {
        state.error = null;

        if (state.items.length) {
          state.isRefreshing = true;
        } else {
          state.status = 'loading';
        }
      })
      .addCase(loadIncidents.fulfilled, (state, action) => {
        state.error = null;
        state.isRefreshing = false;
        state.items = action.payload;
        state.lastSyncedAt = new Date().toISOString();
        state.status = 'success';
      })
      .addCase(loadIncidents.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to load incidents.';
        state.isRefreshing = false;
        state.status = state.items.length ? 'success' : 'failed';
      })
      .addCase(saveIncidentStatus.pending, (state, action) => {
        state.error = null;
        state.updatingById[action.meta.arg.id] = true;
      })
      .addCase(saveIncidentStatus.fulfilled, (state, action) => {
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
        state.lastSyncedAt = new Date().toISOString();
        delete state.updatingById[action.payload.id];
      })
      .addCase(saveIncidentStatus.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to save the status change.';
        delete state.updatingById[action.meta.arg.id];
      });
  },
});

export const { clearIncidentError } = incidentsSlice.actions;

export const incidentsReducer = incidentsSlice.reducer;

export const selectIncidentsState = (state: RootState) => state.incidents;
