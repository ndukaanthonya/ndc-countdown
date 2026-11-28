// =========================================================
// 1. ELECTION DAY TARGET (Jan 16, 2027 — 8:00 AM WAT)
// =========================================================
const ELECTION_DAY = new Date("2027-01-16T08:00:00+01:00").getTime();

let currentDaysLeft = 0;

// =========================================================
// 2. LIVE COUNTDOWN
// =========================================================
function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, ELECTION_DAY - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  currentDaysLeft = days;

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// =========================================================
// 3. LIGHT & DARK MODE TOGGLE
// =========================================================
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem("ndc-theme");

if (
  savedTheme === "dark" ||
  (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  htmlEl.classList.add("dark");
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const isDark = htmlEl.classList.toggle("dark");
  localStorage.setItem("ndc-theme", isDark ? "dark" : "light");
});

// =========================================================
// 4. BOTTOM DOCK: SHARE TO WHATSAPP
// =========================================================
document.getElementById("btn-whatsapp").addEventListener("click", () => {
  const pageUrl = window.location.href;
  const text =
    `${currentDaysLeft} days left until Nigeria's Presidential Election (Jan 16, 2027)! ` +
    `Nigeria Will Be OK. Track the live countdown here: ${pageUrl}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
});

// =========================================================
// 5. BOTTOM DOCK: ADD TO CALENDAR (.ics Download)
// =========================================================
document.getElementById("btn-calendar").addEventListener("click", () => {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nigeria Will Be OK//2027 Countdown//EN",
    "BEGIN:VEVENT",
    "DTSTART:20270116T070000Z", // 8:00 AM WAT
    "DTEND:20270116T133000Z",   // 2:30 PM WAT
    "SUMMARY:Nigeria Presidential Election Day — Vote NDC",
    "DESCRIPTION:Nigeria Will Be OK. Remember your valid PVC for BVAS accreditation.",
    "LOCATION:Your Assigned Polling Unit, Nigeria",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Nigeria-Election-Day-2027.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
});

// =========================================================
// 6. BOTTOM DOCK: DOWNLOAD SMART BALLOT APP
// =========================================================
document.getElementById("btn-smartballot").addEventListener("click", () => {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) {
    window.open(
      "https://play.google.com/store/apps/details?id=com.smartballot.app",
      "_blank"
    );
  } else if (/iPad|iPhone|iPod/.test(ua)) {
    window.open(
      "https://apps.apple.com/ng/app/smartballot/id6746402345",
      "_blank"
    );
  } else {
    window.open("https://smartballotapp.com/", "_blank");
  }
});