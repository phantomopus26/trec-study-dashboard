/**
 * Storage utility for the TREC Dashboard.
 *
 * Originally used Claude.ai's window.storage API (persistent storage).
 * Migrated to localStorage for standalone use with Claude Code.
 *
 * Storage key: 'trec-dashboard-v2'
 */

const STORAGE_KEY = 'trec-dashboard-v2';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Failed to load dashboard state:', e);
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save dashboard state:', e);
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear dashboard state:', e);
  }
}
