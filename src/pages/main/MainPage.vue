<script setup lang="ts">
import { useDailyTodo } from './useDailyTodo'
import { useTodayLogEntries, addLogEntry } from '../../entities/log-entry/logEntry'
import { deleteTodo, useTodos } from '../../entities/todo/todo'

const todos = useTodos()
const dailyTodo = useDailyTodo()
const todayEntries = useTodayLogEntries()

async function handleDone() {
  if (!dailyTodo.value?.id) return
  await addLogEntry(dailyTodo.value.id, dailyTodo.value.text, 'done')
}

async function handleDoneAndDelete() {
  if (!dailyTodo.value?.id) return
  await addLogEntry(dailyTodo.value.id, dailyTodo.value.text, 'doneAndDelete')
  await deleteTodo(dailyTodo.value.id)
}

async function handleJustDelete() {
  if (!dailyTodo.value?.id) return
  await addLogEntry(dailyTodo.value.id, dailyTodo.value.text, 'justDelete')
  await deleteTodo(dailyTodo.value.id)
}

async function handleImpossible() {
  if (!dailyTodo.value?.id) return
  await addLogEntry(dailyTodo.value.id, dailyTodo.value.text, 'impossibleToday')
}
</script>

<template>
  <main class="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center p-8 gap-8">
    <p
      v-if="todos.length === 0"
      class="text-center opacity-40"
    >
      Add some todos in the List tab.
    </p>

    <p
      v-else-if="todayEntries.length > 0"
      class="text-center text-2xl opacity-60"
    >
      Nothing more to do today.
    </p>

    <template v-else>
      <p class="text-3xl font-semibold text-center max-w-sm">
        {{ dailyTodo?.text }}
      </p>
      <div class="flex flex-col gap-2 w-full max-w-xs">
        <button
          class="btn btn-success"
          @click="handleDone"
        >
          Done
        </button>
        <button
          class="btn btn-success btn-outline"
          @click="handleDoneAndDelete"
        >
          Done &amp; Delete
        </button>
        <button
          class="btn btn-error btn-outline"
          @click="handleJustDelete"
        >
          Just Delete
        </button>
        <button
          class="btn btn-ghost"
          @click="handleImpossible"
        >
          Impossible Today
        </button>
      </div>
    </template>
  </main>
</template>
