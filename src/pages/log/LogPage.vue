<script setup lang="ts">
import { computed } from 'vue'
import { useLogEntries, useTodayLogEntries } from '../../entities/log-entry/logEntry'
import LogItem from './LogItem.vue'

const entries = useLogEntries()
const todayEntries = useTodayLogEntries()
const todayIds = computed(() => new Set(todayEntries.value.map(e => e.id!)))
</script>

<template>
  <main class="p-4">
    <h1 class="text-lg font-semibold mb-4">
      Log
    </h1>
    <div
      v-if="entries.length === 0"
      class="text-center opacity-40 mt-8"
    >
      Nothing logged yet.
    </div>
    <ul class="flex flex-col divide-y divide-base-200">
      <LogItem
        v-for="entry in entries"
        :key="entry.id!"
        :entry="entry"
        :is-deletable="todayIds.has(entry.id!)"
      />
    </ul>
  </main>
</template>
