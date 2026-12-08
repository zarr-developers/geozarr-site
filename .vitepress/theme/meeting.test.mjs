// Run with: node .vitepress/theme/meeting.test.mjs
import assert from "node:assert/strict";
import { nextMeeting, toLocalISODate, timezoneLink, meetingTimeLabel } from "./meeting.js";

const next = (iso) => {
  const d = nextMeeting(new Date(iso + "T12:00:00"));
  return d && toLocalISODate(d);
};

assert.equal(next("2026-10-07"), "2026-11-19"); // skips Nov 3, the usual first Tuesday
assert.equal(next("2026-11-02"), "2026-11-19");
assert.equal(next("2026-11-19"), "2026-11-19");
assert.equal(next("2026-11-20"), "2026-12-10"); // first fortnightly Thursday meeting
assert.equal(next("2026-12-10"), "2026-12-10");
assert.equal(next("2026-12-01"), "2026-12-10");
assert.equal(next("2026-12-11"), "2027-01-07"); // Dec 24 is skipped
assert.equal(next("2027-01-07"), "2027-01-07");
assert.equal(next("2027-01-08"), "2027-01-21");
assert.equal(next("2027-01-22"), null); // nothing listed after Jan 21 yet
assert.equal(next("2026-09-15"), "2026-10-06");
assert.equal(meetingTimeLabel("2026-11-19"), "11:00 AM ET");
assert.equal(meetingTimeLabel("2026-12-10"), "11:00 AM ET");
assert.equal(meetingTimeLabel("2027-01-07"), "11:00 AM ET");
assert.match(timezoneLink("2026-11-19"), /iso=20261119T11&/);
assert.match(timezoneLink("2026-12-10"), /iso=20261210T11&/);
assert.match(timezoneLink("2027-01-21"), /iso=20270121T11&/);
console.log("meeting.js ok");
