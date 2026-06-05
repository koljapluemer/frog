import { db, useLiveQuery } from '../../db/db'
import type { Todo } from '../../db/db'

export type { Todo }

export function useTodos() {
  return useLiveQuery(() => db.todos.toArray(), [] as Todo[])
}

export async function addTodo(text: string) {
  return db.todos.add({ text })
}

export async function updateTodo(id: number, text: string) {
  return db.todos.update(id, { text })
}

export async function deleteTodo(id: number) {
  return db.todos.delete(id)
}
