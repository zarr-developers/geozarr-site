<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import { toLocalISODate, nextMeeting, timezoneLink, meetingTimeLabel, CALENDAR_URL } from "./meeting.js";

const now = ref(new Date());
const dismissed = ref(false);
const bannerRef = ref(null);

function updateHeight() {
  const height = bannerRef.value ? bannerRef.value.offsetHeight : 0;
  document.documentElement.style.setProperty(
    "--vp-layout-top-height",
    `${height}px`
  );
}

function clearHeight() {
  document.documentElement.style.setProperty("--vp-layout-top-height", "0px");
}

onMounted(() => {
  dismissed.value =
    sessionStorage.getItem("meeting-banner-dismissed") === dismissKey.value;
  nextTick(updateHeight);
  window.addEventListener("resize", updateHeight);
});

onUnmounted(() => {
  clearHeight();
  window.removeEventListener("resize", updateHeight);
});

watch(dismissed, (val) => {
  if (val) clearHeight();
});

const date = computed(() => {
  const d = meetingDate(now.value);
  return d ? toLocalISODate(d) : null;
});

// True when no upcoming meeting has a confirmed date: the banner then asks
// people to subscribe to the calendar instead of announcing a date.
const subscribeOnly = computed(() => nextMeeting(now.value) === null);
const dismissKey = computed(() => date.value || "subscribe");

const daysUntil = computed(() => {
  if (!date.value) return null;
  const today = new Date(toLocalISODate(now.value) + "T00:00:00");
  const meeting = new Date(date.value + "T00:00:00");
  return Math.round((meeting - today) / 86400000);
});

const label = computed(() => {
  const d = daysUntil.value;
  if (d === null) return "";
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  return `In ${d} days`;
});

const formattedDate = computed(() => {
  if (!date.value) return "";
  const d = new Date(date.value + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
});

const timezoneLinkHref = computed(() => timezoneLink(date.value));
const timeLabel = computed(() => meetingTimeLabel(date.value));

function dismiss() {
  dismissed.value = true;
  sessionStorage.setItem("meeting-banner-dismissed", dismissKey.value);
}

/**
 * Returns the next meeting date if `now` falls within the week
 * leading up to it (the meeting day or up to 7 days before). Otherwise null.
 */
function meetingDate(now) {
  const meetingDay = nextMeeting(now);
  if (!meetingDay) return null;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = (meetingDay - today) / 86400000;

  if (diffDays >= 0 && diffDays <= 7) {
    return meetingDay;
  }
  return null;
}
</script>

<template>
  <div v-if="(date || subscribeOnly) && !dismissed" ref="bannerRef" class="meeting-banner">
    <div v-if="date" class="meeting-banner-content">
      <span class="meeting-banner-text">
        <strong>{{ label }}:</strong> GeoZarr SWG Monthly Meeting — {{ formattedDate }} at
        <a
          :href="timezoneLinkHref"
          target="_blank"
          rel="noopener"
        >{{ timeLabel }}</a>
      </span>
      <a class="meeting-banner-link" href="https://docs.google.com/document/d/1LLbp4HdB6rjanOAlXGf6t-7dMuICBKx4YLvZJyjkfw0/edit" target="_blank" rel="noopener">Meeting details + agenda</a>
      <a class="meeting-banner-link" :href="CALENDAR_URL" target="_blank" rel="noopener">Add to calendar</a>
      <button class="meeting-banner-close" @click="dismiss" aria-label="Dismiss banner">&times;</button>
    </div>
    <div v-else class="meeting-banner-content">
      <span class="meeting-banner-text">
        <strong>GeoZarr SWG Monthly Meeting:</strong> subscribe to the calendar for upcoming meeting dates
      </span>
      <a class="meeting-banner-link" :href="CALENDAR_URL" target="_blank" rel="noopener">Subscribe to the calendar</a>
      <button class="meeting-banner-close" @click="dismiss" aria-label="Dismiss banner">&times;</button>
    </div>
  </div>
</template>

<style scoped>
.meeting-banner {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: var(--vp-z-index-layout-top);
  /* --vp-c-brand-soft is translucent; layer it over the opaque page background
     so scrolled content doesn't show through the fixed banner. */
  background: linear-gradient(var(--vp-c-brand-soft), var(--vp-c-brand-soft))
    var(--vp-c-bg);
  border-bottom: 1px solid var(--vp-c-brand-1);
  padding: 8px 16px;
  text-align: center;
  font-size: 14px;
  line-height: 1.5;
}

.meeting-banner-content {
  max-width: 1152px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.meeting-banner a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
}

.meeting-banner a:hover {
  color: var(--vp-c-brand-3);
}

.meeting-banner-close {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: var(--vp-c-text-2);
  padding: 0 4px;
  line-height: 1;
  margin-left: 4px;
}

.meeting-banner-close:hover {
  color: var(--vp-c-text-1);
}
</style>
