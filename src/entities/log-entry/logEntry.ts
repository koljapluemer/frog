import { db, useLiveQuery, toDayKey } from '../../db/db'
import type { LogEntry } from '../../db/db'

export type { LogEntry }

export function useLogEntries() {
  return useLiveQuery(
    () => db.logEntries.orderBy('timestamp').reverse().toArray(),
    [] as LogEntry[],
  )
}

export function useTodayLogEntries() {
  return useLiveQuery(
    () => db.logEntries.where('dayKey').equals(toDayKey()).toArray(),
    [] as LogEntry[],
  )
}

export async function addLogEntry(
  todoId: number | null,
  todoText: string,
  action: LogEntry['action'],
) {
  return db.logEntries.add({
    dayKey: toDayKey(),
    todoId,
    todoText,
    action,
    timestamp: new Date(),
  })
}

export async function deleteLogEntry(id: number) {
  return db.logEntries.delete(id)
}
