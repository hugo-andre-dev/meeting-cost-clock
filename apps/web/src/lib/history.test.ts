import { beforeEach, describe, expect, it } from 'vitest';
import { addSession, clearSessions, loadSessions, type MeetingSession } from './history';

const sample: MeetingSession = {
  id: '1',
  title: 'Standup',
  attendees: 5,
  hourlyRate: 60,
  durationSeconds: 300,
  cost: 25,
  endedAt: '2026-01-01T00:00:00.000Z',
};

beforeEach(() => {
  localStorage.clear();
});

describe('loadSessions', () => {
  it('returns an empty array when nothing is stored', () => {
    expect(loadSessions()).toEqual([]);
  });

  it('returns an empty array for corrupt data instead of throwing', () => {
    localStorage.setItem('meeting-cost-clock:sessions', '{not json');
    expect(loadSessions()).toEqual([]);
  });
});

describe('addSession', () => {
  it('prepends the new session and persists it', () => {
    addSession(sample);
    const second = { ...sample, id: '2', title: 'Retro' };
    const result = addSession(second);
    expect(result).toEqual([second, sample]);
    expect(loadSessions()).toEqual([second, sample]);
  });
});

describe('clearSessions', () => {
  it('empties the stored history', () => {
    addSession(sample);
    clearSessions();
    expect(loadSessions()).toEqual([]);
  });
});
