import type { SessionLog, UserSettings } from '../types';

const LOG_KEY = 'vikry-gym-guide:logs:v1';
const SETTINGS_KEY = 'vikry-gym-guide:settings:v1';

export const defaultSettings: UserSettings = {
  startDate: new Date().toISOString().slice(0, 10),
  bodyWeightKg: '74',
  gymStartHour: '18:30',
  treadmillDefault: 'Speed 4 · incline 4–8 · 10–15 menit'
};

export function loadLogs(): SessionLog[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLogs(logs: SessionLog[]) {
  localStorage.setItem(LOG_KEY, JSON.stringify(logs));
}

export function addLog(log: SessionLog) {
  const logs = loadLogs();
  saveLogs([log, ...logs]);
}

export function deleteLog(id: string) {
  saveLogs(loadLogs().filter((log) => log.id !== id));
}

export function clearLogs() {
  localStorage.removeItem(LOG_KEY);
}

export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...defaultSettings, ...JSON.parse(raw) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: UserSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function exportPayload() {
  return {
    exportedAt: new Date().toISOString(),
    settings: loadSettings(),
    logs: loadLogs()
  };
}

export function importPayload(raw: string) {
  const parsed = JSON.parse(raw);
  if (parsed.settings) saveSettings({ ...defaultSettings, ...parsed.settings });
  if (Array.isArray(parsed.logs)) saveLogs(parsed.logs);
}
