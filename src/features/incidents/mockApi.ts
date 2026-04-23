import { seedIncidents } from './mockData';
import type { Incident, IncidentStatus } from './types';

let records = seedIncidents.map(cloneIncident);
let failNextSync = false;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cloneIncident(incident: Incident): Incident {
  return {
    ...incident,
    activity: incident.activity.map((entry) => ({ ...entry })),
  };
}

async function maybeFail() {
  await wait(480);

  if (failNextSync) {
    failNextSync = false;
    throw new Error('Sync failed. Check the retry path and try again.');
  }
}

export function queueFailedSync() {
  failNextSync = true;
}

export async function listIncidents() {
  await maybeFail();
  return records.map(cloneIncident);
}

export async function updateIncidentStatus(id: string, status: IncidentStatus) {
  await maybeFail();

  const target = records.find((item) => item.id === id);

  if (!target) {
    throw new Error('That incident no longer exists in the mock data.');
  }

  const now = new Date().toISOString();

  const updated: Incident = {
    ...target,
    activity: [
      {
        actor: 'Release desk',
        at: now,
        id: `${id}-${now}`,
        label: 'Status change',
        note: `Status moved to ${status}.`,
      },
      ...target.activity,
    ],
    status,
    updatedAt: now,
  };

  records = records.map((item) => (item.id === id ? updated : item));

  return cloneIncident(updated);
}
