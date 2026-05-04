import * as SQLite from "expo-sqlite";

import { routine, type WorkoutDay } from "@/constants/routine";

export type SetEntry = {
  weight: string;
  reps: string;
  done: boolean;
};

export type ExerciseLogEntry = {
  exerciseId: string;
  exerciseName: string;
  group: string;
  sets: SetEntry[];
  note?: string;
};

export type WorkoutLog = {
  id?: number;
  day: WorkoutDay;
  date: string;
  notes: string;
  entries: ExerciseLogEntry[];
  createdAt?: string;
};

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function getDb() {
  dbPromise ??= SQLite.openDatabaseAsync("workout-tracker.db");
  return dbPromise;
}

export async function initDB() {
  const db = await getDb();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS workout_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      day TEXT NOT NULL,
      date TEXT NOT NULL,
      notes TEXT,
      entries TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );
  `);
}

export async function saveWorkoutLog(log: WorkoutLog) {
  const db = await getDb();
  const createdAt = new Date().toISOString();

  const result = await db.runAsync(
    `INSERT INTO workout_logs (day, date, notes, entries, createdAt) VALUES (?, ?, ?, ?, ?);`,
    [log.day, log.date, log.notes, JSON.stringify(log.entries), createdAt],
  );

  return result.lastInsertRowId;
}

export async function getWorkoutLogs(limit = 50): Promise<WorkoutLog[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<{
    id: number;
    day: WorkoutDay;
    date: string;
    notes: string | null;
    entries: string;
    createdAt: string;
  }>(
    `SELECT * FROM workout_logs ORDER BY date DESC, id DESC LIMIT ?;`,
    [limit],
  );

  return rows.map((row) => ({
    ...row,
    notes: row.notes ?? "",
    entries: JSON.parse(row.entries),
  }));
}

export async function getLatestLogForExercise(exerciseId: string) {
  const logs = await getWorkoutLogs(200);

  for (const log of logs) {
    const entry = log.entries.find((item) => item.exerciseId === exerciseId);
    if (entry) {
      return { log, entry };
    }
  }

  return null;
}

export async function getPersonalRecords() {
  const logs = await getWorkoutLogs(300);
  const records = new Map<
    string,
    { exerciseName: string; weight: number; reps: number; date: string }
  >();

  logs.forEach((log) => {
    log.entries.forEach((entry) => {
      entry.sets.forEach((set) => {
        const weight = Number(set.weight);
        const reps = Number(set.reps);

        if (!Number.isFinite(weight) || !Number.isFinite(reps) || weight <= 0) {
          return;
        }

        const current = records.get(entry.exerciseId);
        if (!current || weight > current.weight) {
          records.set(entry.exerciseId, {
            exerciseName: entry.exerciseName,
            weight,
            reps,
            date: log.date,
          });
        }
      });
    });
  });

  return Array.from(records.values()).sort((a, b) => b.weight - a.weight);
}

export function buildEmptyEntries(day: WorkoutDay): ExerciseLogEntry[] {
  return routine
    .filter((exercise) => exercise.day === day)
    .map((exercise) => ({
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      group: exercise.group,
      note: exercise.note,
      sets: Array.from({ length: exercise.sets }, () => ({
        weight: "",
        reps: exercise.reps === "failure" || exercise.reps === "per side" ? "" : exercise.reps,
        done: false,
      })),
    }));
}
