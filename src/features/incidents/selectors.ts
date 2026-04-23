import { createSelector } from '@reduxjs/toolkit';

import type { RootState } from '../../store/store';
import { selectFilters } from '../filters/filtersSlice';

const severityRank = {
  critical: 4,
  high: 3,
  low: 1,
  medium: 2,
} as const;

const unresolvedStatuses = new Set(['open', 'investigating', 'blocked']);

export const selectAllIncidents = (state: RootState) => state.incidents.items;

export const selectFilteredIncidents = createSelector(
  [selectAllIncidents, selectFilters],
  (items, filters) => {
    const query = filters.query.trim().toLowerCase();

    return [...items]
      .filter((incident) => {
        if (filters.status !== 'all' && incident.status !== filters.status) {
          return false;
        }

        if (filters.severity !== 'all' && incident.severity !== filters.severity) {
          return false;
        }

        if (filters.team !== 'all' && incident.team !== filters.team) {
          return false;
        }

        if (!query) {
          return true;
        }

        return (
          incident.id.toLowerCase().includes(query) || incident.title.toLowerCase().includes(query)
        );
      })
      .sort((left, right) => {
        const severityDelta = severityRank[right.severity] - severityRank[left.severity];

        if (severityDelta !== 0) {
          return severityDelta;
        }

        return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
      });
  }
);

export const selectReleaseHealth = createSelector([selectAllIncidents], (items) => {
  const unresolved = items.filter((item) => unresolvedStatuses.has(item.status));
  const critical = unresolved.filter((item) => item.severity === 'critical');
  const blocked = unresolved.filter((item) => item.status === 'blocked');
  const high = unresolved.filter((item) => item.severity === 'high');
  const thirdParty = unresolved.filter((item) => item.source === 'third-party');
  const stale = unresolved.filter(
    (item) => Date.now() - new Date(item.updatedAt).getTime() > 24 * 60 * 60 * 1000
  );

  let tone: 'ready' | 'risk' | 'blocked' = 'ready';
  let summary = 'This release looks clean enough to ship right now.';

  if (critical.length > 0 || blocked.length > 0) {
    tone = 'blocked';
    summary =
      critical.length > 0
        ? `${critical.length} critical incident still needs attention before sign-off.`
        : `${blocked.length} incident is stuck behind another team or vendor.`;
  } else if (high.length >= 2 || thirdParty.length > 0 || stale.length > 0) {
    tone = 'risk';
    summary = 'The release is close but still needs one more pass before it feels safe.';
  }

  const reasons: string[] = [];

  if (critical.length > 0) {
    reasons.push(
      `${critical.length} critical incident ${critical.length === 1 ? 'is' : 'are'} still unresolved.`
    );
  }

  if (blocked.length > 0) {
    reasons.push(
      `${blocked.length} item ${blocked.length === 1 ? 'is' : 'are'} blocked on another team.`
    );
  }

  if (thirdParty.length > 0) {
    reasons.push(
      `${thirdParty.length} open issue ${thirdParty.length === 1 ? 'depends' : 'depend'} on a third-party feed or service.`
    );
  }

  if (stale.length > 0) {
    reasons.push(
      `${stale.length} incident ${stale.length === 1 ? 'has' : 'have'} not been updated in over 24 hours.`
    );
  }

  if (reasons.length === 0) {
    reasons.push('No open high or critical incidents are sitting in the queue.');
  }

  return {
    reasons: reasons.slice(0, 3),
    summary,
    tone,
    totalCount: items.length,
    unresolvedCount: unresolved.length,
  };
});
