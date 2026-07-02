export interface MeetingSession {
  id: string;
  title: string;
  attendees: number;
  hourlyRate: number;
  durationSeconds: number;
  cost: number;
  endedAt: string;
}

const STORAGE_KEY = 'meeting-cost-clock:sessions';

export function loadSessions(): MeetingSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MeetingSession[]) : [];
  } catch {
    return [];
  }
}

export function addSession(session: MeetingSession): MeetingSession[] {
  const sessions = [session, ...loadSessions()];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  return sessions;
}

export function clearSessions(): void {
  localStorage.removeItem(STORAGE_KEY);
}
