<script setup>
import { ref, computed } from "vue";
import { toLocalISODate, nextMeeting, timezoneLink, CALENDAR_URL } from "./meeting.js";

const now = ref(new Date());

const link = computed(() => {
  const next = nextMeeting(now.value);
  return next ? timezoneLink(toLocalISODate(next)) : CALENDAR_URL;
});
</script>

<template>
  <a :href="link" target="_blank" rel="noopener"><slot>time-zone converter</slot></a>
</template>
