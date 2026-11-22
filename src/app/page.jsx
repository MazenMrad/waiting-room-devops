'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'waiting-room-client-id';

function readClientId() {
  let id = window.localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = window.crypto.randomUUID();
    window.localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}

export default function Home() {
  const [clientId, setClientId] = useState(null);
  const [mine, setMine] = useState(null);
  const [queue, setQueue] = useState({ count: 0, tickets: [], nowServing: null });
  const [version, setVersion] = useState('local');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stale, setStale] = useState(false);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [confirmServe, setConfirmServe] = useState(false);
  const [code, setCode] = useState('');
  const [lookedUp, setLookedUp] = useState(null);
  const [lookupError, setLookupError] = useState('');

  const load = useCallback(async (id, quiet = false) => {
    try {
      const [mineRes, queueRes, healthRes] = await Promise.all([
        fetch(`/api/tickets?clientId=${encodeURIComponent(id)}`, { cache: 'no-store' }),
        fetch('/api/queue', { cache: 'no-store' }),
        fetch('/health', { cache: 'no-store' }),
      ]);
      if (!mineRes.ok || !queueRes.ok) throw new Error('The waiting room is unavailable');
      setMine(await mineRes.json());
      setQueue(await queueRes.json());
      if (healthRes.ok) {
        const health = await healthRes.json();
        if (health.version) setVersion(health.version);
      }
      setStale(false);
      setSecondsAgo(0);
    } catch (err) {
      if (quiet) {
        setStale(true);
        return;
      }
      throw err;
    }
  }, []);

  useEffect(() => {
    const id = readClientId();
    setClientId(id);
    load(id)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [load]);

  useEffect(() => {
    if (!clientId) return undefined;
    const timer = setInterval(() => load(clientId, true), 5000);
    return () => clearInterval(timer);
  }, [clientId, load]);

  useEffect(() => {
    const timer = setInterval(() => setSecondsAgo((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  async function join() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ clientId }),
      });
      if (!res.ok) throw new Error('Could not join the queue. Please try again.');
      await load(clientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function serveNext() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/tickets/serve', { method: 'POST' });
      if (!res.ok) throw new Error('Could not serve the next visitor. Please try again.');
      setConfirmServe(false);
      await load(clientId);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function lookup(event) {
    event.preventDefault();
    setLookupError('');
    setLookedUp(null);
    const res = await fetch(`/api/tickets?code=${encodeURIComponent(code.trim())}`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      setLookupError('No ticket with that code.');
      return;
    }
    const result = await res.json();
    if (!result.ticket) {
      setLookupError('No ticket with that code.');
      return;
    }
    setLookedUp(result);
  }

  const status = mine?.ticket?.status || 'new';
  const yourTurn = status === 'served';

  return (
    <main className="shell">
      <header className="intro">
        <h1>Waiting Room</h1>
        <p className="lede">
          Take a ticket, watch your position, and let the desk call the next visitor.
        </p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="retry"
            onClick={() => clientId && load(clientId).then(() => setError('')).catch(() => {})}
          >
            Retry
          </button>
        </div>
      )}

      {stale && (
        <p className="connection-note" role="status">Connection lost — reconnecting…</p>
      )}

      <section className="grid" aria-busy={loading}>
        <div className="card">
          <div className="card-head">
            <h2>Your ticket</h2>
            <span className={`pill ${status === 'waiting' ? 'pill-live' : ''}`}>
              {yourTurn ? 'your turn' : status}
            </span>
          </div>

          <div className="ticket-region" aria-live="polite">
            {loading ? (
              <p className="empty">Loading your ticket…</p>
            ) : yourTurn ? (
              <div className="ticket ticket-turn">
                <div className="ticket-code">{mine.ticket.code}</div>
                <p className="turn-note">You&apos;re up — please go to the desk.</p>
              </div>
            ) : mine?.ticket ? (
              <div className="ticket" key={mine.ticket.id}>
                <div className="ticket-code">{mine.ticket.code}</div>
                <div className="ticket-meta">
                  <div><span>Position</span><strong>{mine.position}</strong></div>
                  <div><span>Estimated wait</span><strong>~{mine.estimatedWaitMinutes} min</strong></div>
                </div>
                <p className="keep-code">Keep this code to check your position on another device.</p>
              </div>
            ) : (
              <p className="empty">You have no ticket yet. Joining takes one click.</p>
            )}
          </div>

          <div className="role-block">
            <p className="role-note">For visitors</p>
            <button className="button" type="button" onClick={join} disabled={busy || status === 'waiting'}>
              {status === 'waiting' ? 'Already in queue' : 'Join the queue'}
            </button>
          </div>

          <form className="lookup" onSubmit={lookup}>
            <label htmlFor="lookup-code">Check by code</label>
            <div className="lookup-row">
              <input
                id="lookup-code"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="A001"
                autoComplete="off"
              />
              <button type="submit" className="button button-ghost">Look up</button>
            </div>
            {lookupError && <p className="lookup-error">{lookupError}</p>}
            {lookedUp && (
              <p className="lookup-result" role="status">
                {lookedUp.ticket.code}: position {lookedUp.position}, ~{lookedUp.estimatedWaitMinutes} min
              </p>
            )}
          </form>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Live queue</h2>
            <span className={`pill ${queue.count > 0 ? 'pill-live' : ''}`}>{queue.count} waiting</span>
          </div>

          <div className="now-serving" aria-live="polite">
            <span>Now serving</span>
            <strong>{queue.nowServing?.code || '—'}</strong>
          </div>

          <ul className="queue" aria-label="People waiting" aria-live="polite">
            {queue.tickets.length === 0 && <li className="empty">Nobody is waiting. Joining takes one click.</li>}
            {queue.tickets.slice(0, 5).map((ticket, index) => (
              <li key={ticket.id}>
                <span className="queue-pos">{index + 1}</span>
                <span className="queue-code">{ticket.code}</span>
                <span className="queue-since"><span className="sr-only">Joined </span>{new Date(ticket.created_at).toLocaleTimeString()}</span>
              </li>
            ))}
            {queue.tickets.length > 5 && (
              <li className="queue-more">and {queue.tickets.length - 5} more</li>
            )}
          </ul>

          <div className="role-block">
            <p className="role-note">At the desk only</p>
            {confirmServe ? (
              <div className="confirm">
                <span>Serve {queue.tickets[0]?.code}?</span>
                <button className="button" type="button" onClick={serveNext} disabled={busy}>Confirm</button>
                <button className="button button-ghost" type="button" onClick={() => setConfirmServe(false)}>Cancel</button>
              </div>
            ) : (
              <button
                className="button button-ghost"
                type="button"
                onClick={() => setConfirmServe(true)}
                disabled={busy || queue.count === 0}
              >
                Serve next visitor
              </button>
            )}
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>{stale ? 'Last update failed' : `Updated ${secondsAgo}s ago`} · Health: <code>/health</code></span>
        <span>Version: <code>{version}</code></span>
      </footer>
    </main>
  );
}
