<script setup lang="ts">
import { ref } from 'vue'
import { Trash2 } from 'lucide-vue-next'
import type { Todo } from '../../entities/todo/todo'
import { addTodo, updateTodo, deleteTodo } from '../../entities/todo/todo'

const props = defineProps<{ todo: Todo | null }>()

const text = ref(props.todo?.text ?? '')

async function saveOnBlur() {
  const trimmed = text.value.trim()
  if (props.todo === null) {
    if (!trimmed) return
    await addTodo(trimmed)
    text.value = ''
  } else {
    if (!trimmed) return
    await updateTodo(props.todo.id!, trimmed)
  }
}

async function handleDelete() {
  if (props.todo?.id != null) {
    await deleteTodo(props.todo.id)
  }
}
</script>

<template>
  <tr>
    <td>
      <input
        v-model="text"
        type="text"
        class="input input-sm input-ghost w-full"
        placeholder="New todo"
        @blur="saveOnBlur"
      >
    </td>
    <td class="w-10">
      <button
        v-if="todo"
        class="btn btn-ghost btn-sm btn-circle"
        @click="handleDelete"
      >
        <Trash2 :size="16" />
      </button>
    </td>
  </tr>
</template>
