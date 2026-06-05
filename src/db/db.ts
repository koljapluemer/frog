import Dexie, { type Table, liveQuery } from 'dexie'
import { shallowRef, onUnmounted, type ShallowRef } from 'vue'

export interface Todo {
  id?: number
  text: string
}

export interface LogEntry {
  id?: number
  dayKey: string
  todoId: number | null
  todoText: string
  action: 'done' | 'doneAndDelete' | 'justDelete' | 'impossibleToday'
  timestamp: Date
}

export interface DailySelection {
  dayKey: string
  todoId: number
}

class FrogDb extends Dexie {
  todos!: Table<Todo>
  logEntries!: Table<LogEntry>
  dailySelections!: Table<DailySelection>

  constructor() {
    super('frog')
    this.version(1).stores({
      todos: '++id',
      logEntries: '++id,dayKey,timestamp',
      dailySelections: 'dayKey',
    })
  }
}

export const db = new FrogDb()

export function toDayKey(date = new Date()): string {
  const shifted = new Date(date.getTime() - 4 * 60 * 60 * 1000)
  return shifted.toISOString().split('T')[0]
}

export function useLiveQuery<T>(querier: () => T | Promise<T>, initial: T): ShallowRef<T> {
  const result = shallowRef<T>(initial)
  const sub = liveQuery(querier).subscribe({ next: (v) => { result.value = v } })
  onUnmounted(() => sub.unsubscribe())
  return result
}
