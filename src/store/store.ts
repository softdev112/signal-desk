import { configureStore } from '@reduxjs/toolkit';

import { filtersReducer } from '../features/filters/filtersSlice';
import { incidentsReducer } from '../features/incidents/incidentsSlice';

export const store = configureStore({
  reducer: {
    incidents: incidentsReducer,
    filters: filtersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
