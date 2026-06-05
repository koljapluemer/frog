import { shallowRef, watch } from 'vue'
import { db, toDayKey } from '../../db/db'
import { useTodos } from '../../entities/todo/todo'
import type { Todo } from '../../entities/todo/todo'

export function useDailyTodo() {
  const todos = useTodos()
  const dailyTodo = shallowRef<Todo | null>(null)

  watch(todos, async (allTodos) => {
    if (!allTodos.length) {
      dailyTodo.value = null
      return
    }

    const todayKey = toDayKey()
    const existing = await db.dailySelections.get(todayKey)
    if (existing) {
      const found = allTodos.find(t => t.id === existing.todoId)
      if (found) {
        dailyTodo.value = found
        return
      }
    }

    const yesterdayKey = toDayKey(new Date(Date.now() - 24 * 60 * 60 * 1000))
    const yesterday = await db.dailySelections.get(yesterdayKey)
    const pool = yesterday ? allTodos.filter(t => t.id !== yesterday.todoId) : allTodos
    const candidates = pool.length ? pool : allTodos
    const picked = candidates[Math.floor(Math.random() * candidates.length)]

    await db.dailySelections.put({ dayKey: todayKey, todoId: picked.id! })
    dailyTodo.value = picked
  }, { immediate: true })

  return dailyTodo
}
