<script setup lang="ts">
import { useTodos } from '../../entities/todo/todo'
import TodoRow from './TodoRow.vue'

const todos = useTodos()
</script>

<template>
  <main class="p-4">
    <h1 class="text-lg font-semibold mb-4">
      Todos
    </h1>
    <div class="overflow-x-auto">
      <table class="table w-full">
        <tbody>
          <TodoRow
            v-for="todo in todos"
            :key="todo.id!"
            :todo="todo"
          />
          <TodoRow :todo="null" />
        </tbody>
      </table>
    </div>
  </main>
</template>
