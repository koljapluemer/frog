<script setup lang="ts">
import { ref } from 'vue'
import { Trash2 } from 'lucide-vue-next'
import type { LogEntry } from '../../entities/log-entry/logEntry'
import { deleteLogEntry } from '../../entities/log-entry/logEntry'

const props = defineProps<{ entry: LogEntry; isDeletable: boolean }>()

const isHolding = ref(false)
let holdTimer: ReturnType<typeof setTimeout> | null = null

function startHold() {
  isHolding.value = true
  holdTimer = setTimeout(async () => {
    if (props.entry.id != null) {
      await deleteLogEntry(props.entry.id)
    }
  }, 2000)
}

function cancelHold() {
  isHolding.value = false
  if (holdTimer) {
    clearTimeout(holdTimer)
    holdTimer = null
  }
}

const actionLabels: Record<LogEntry['action'], string> = {
  done: 'Done',
  doneAndDelete: 'Done & deleted',
  justDelete: 'Deleted',
  impossibleToday: 'Impossible today',
}

const actionBadges: Record<LogEntry['action'], string> = {
  done: 'badge-success',
  doneAndDelete: 'badge-success',
  justDelete: 'badge-error',
  impossibleToday: 'badge-warning',
}

function formatDate(date: Date) {
  const d = date instanceof Date ? date : new Date(date)
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(d)
}
</script>

<template>
  <li class="flex items-center gap-3 py-2.5">
    <div class="flex-1 min-w-0">
      <span class="font-medium">{{ entry.todoText }}</span>
      <span class="text-xs opacity-40 ml-2">{{ formatDate(entry.timestamp) }}</span>
    </div>
    <span
      class="badge badge-sm shrink-0"
      :class="actionBadges[entry.action]"
    >
      {{ actionLabels[entry.action] }}
    </span>
    <button
      v-if="isDeletable"
      class="btn btn-ghost btn-sm btn-circle relative overflow-hidden shrink-0"
      :class="{ 'text-error': isHolding }"
      @mousedown="startHold"
      @mouseup="cancelHold"
      @mouseleave="cancelHold"
      @touchstart.prevent="startHold"
      @touchend="cancelHold"
    >
      <span
        class="hold-progress"
        :class="{ active: isHolding }"
      />
      <Trash2
        :size="16"
        class="relative"
      />
    </button>
  </li>
</template>

<style scoped>
.hold-progress {
  position: absolute;
  inset: 0;
  background: rgba(239, 68, 68, 0.2);
  transform: scaleX(0);
  transform-origin: left;
  border-radius: inherit;
}

.hold-progress.active {
  transform: scaleX(1);
  transition: transform 2s linear;
}
</style>
