import * as SQLite from 'expo-sqlite';
import rawData from './artists.json';

const data = rawData as Fella[];

const db = SQLite.openDatabaseSync('uke19.db');

export function initDB() {
  db.execSync(`
    DROP TABLE IF EXISTS ranking_entries;
    DROP TABLE IF EXISTS ranking_history;
    DROP TABLE IF EXISTS artists;
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS artists (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ranking_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ranked_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS ranking_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ranking_id INTEGER NOT NULL REFERENCES ranking_history(id),
      position INTEGER NOT NULL,
      artist_id INTEGER NOT NULL REFERENCES artists(id)
    );
  `);
}

const fetchData = async (num: number) => {
  if (num <= 0) return;
  try {
    const response = await fetch(`https://artists.serv.imavgs.no/artists?limit=${num}`);

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}, ${response.statusText}`);
    }

    const json = await response.json() as Fella[];
  
    json.forEach(fella => {
      db.runSync('INSERT OR IGNORE INTO artists (id, name) VALUES (?, ?)', [fella.id, fella.name]);
    });
  } catch (err) {
    throw new Error(`[DB][fetchData][Error][${err}]`);
  }
}

export default db;
export { fetchData };