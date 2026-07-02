import { useEffect, useRef, useState } from 'react';
import './App.css';
import {
  costForDuration,
  costPerSecond,
  formatCurrency,
  formatDuration,
  validateSetup,
} from './lib/cost';
import { addSession, clearSessions, loadSessions, type MeetingSession } from './lib/history';

function App() {
  const [title, setTitle] = useState('');
  const [attendees, setAttendees] = useState('5');
  const [hourlyRate, setHourlyRate] = useState('60');
  const [error, setError] = useState<string | null>(null);

  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const startedAtRef = useRef<number | null>(null);

  const [sessions, setSessions] = useState<MeetingSession[]>(() => loadSessions());

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      if (startedAtRef.current !== null) {
        setElapsedSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  const attendeesNum = Number(attendees);
  const rateNum = Number(hourlyRate);
  const costInput = { attendees: attendeesNum, hourlyRate: rateNum };

  const perMinute =
    Number.isFinite(attendeesNum) && Number.isFinite(rateNum) ? costPerSecond(costInput) * 60 : 0;
  const runningCost = costForDuration(costInput, elapsedSeconds);
  const totalHistoryCost = sessions.reduce((sum, s) => sum + s.cost, 0);

  function handleStart() {
    const validation = validateSetup(attendeesNum, rateNum);
    if (!validation.valid) {
      setError(validation.error ?? 'Invalid input.');
      return;
    }
    setError(null);
    setElapsedSeconds(0);
    startedAtRef.current = Date.now();
    setIsRunning(true);
  }

  function handleStop() {
    setIsRunning(false);
    startedAtRef.current = null;
    if (elapsedSeconds < 1) return;

    const session: MeetingSession = {
      id: crypto.randomUUID(),
      title: title.trim() || 'Untitled meeting',
      attendees: attendeesNum,
      hourlyRate: rateNum,
      durationSeconds: elapsedSeconds,
      cost: runningCost,
      endedAt: new Date().toISOString(),
    };
    setSessions(addSession(session));
    setElapsedSeconds(0);
  }

  function handleClearHistory() {
    clearSessions();
    setSessions([]);
  }

  const urgency = runningCost > 200 ? 'high' : runningCost > 50 ? 'medium' : 'low';

  return (
    <div className="page">
      <header className="page-header">
        <h1>Meeting Cost Clock</h1>
        <p className="subtitle">Watch what this meeting is actually costing, in real time.</p>
      </header>

      <section className="card clock-card">
        <div className={`ticker ticker-${isRunning ? urgency : 'idle'}`} data-testid="ticker">
          <span className="ticker-amount">{formatCurrency(runningCost)}</span>
          <span className="ticker-duration">{formatDuration(elapsedSeconds)}</span>
        </div>

        {!isRunning ? (
          <form
            className="setup-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              handleStart();
            }}
          >
            <div className="field">
              <label htmlFor="title">Meeting title</label>
              <input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Sprint planning"
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="attendees">Attendees</label>
                <input
                  id="attendees"
                  type="number"
                  min="1"
                  value={attendees}
                  onChange={(event) => setAttendees(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="rate">Avg hourly rate ($)</label>
                <input
                  id="rate"
                  type="number"
                  min="0"
                  step="1"
                  value={hourlyRate}
                  onChange={(event) => setHourlyRate(event.target.value)}
                />
              </div>
            </div>
            <p className="rate-hint">{formatCurrency(perMinute)} / minute</p>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-start">
              Start meeting
            </button>
          </form>
        ) : (
          <button type="button" className="btn btn-stop" onClick={handleStop}>
            Stop &amp; log meeting
          </button>
        )}
      </section>

      <section className="card history-card">
        <div className="history-header">
          <h2>History</h2>
          {sessions.length > 0 && (
            <button type="button" className="btn-link" onClick={handleClearHistory}>
              Clear
            </button>
          )}
        </div>

        {sessions.length === 0 ? (
          <p className="empty-state">
            No meetings logged yet. Start the clock above to log your first one.
          </p>
        ) : (
          <>
            <p className="history-total">
              Total logged: <strong>{formatCurrency(totalHistoryCost)}</strong> across{' '}
              {sessions.length} {sessions.length === 1 ? 'meeting' : 'meetings'}
            </p>
            <ul className="history-list">
              {sessions.map((session) => (
                <li key={session.id} className="history-item">
                  <div className="history-item-main">
                    <span className="history-item-title">{session.title}</span>
                    <span className="history-item-cost">{formatCurrency(session.cost)}</span>
                  </div>
                  <div className="history-item-meta">
                    {session.attendees} people · {formatDuration(session.durationSeconds)} ·{' '}
                    {new Date(session.endedAt).toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}

export default App;
