const $ = (id) => document.getElementById(id);

function getBrowserName() {
  const ua = navigator.userAgent || "";
  if (/Chrome/i.test(ua)) return "Chrome";
  if (/Firefox/i.test(ua)) return "Firefox";
  if (/Safari/i.test(ua)) return "Safari";
  return "Web browser";
}
function getDeviceName() {
  const ua = navigator.userAgent || "";
  if (/Nexus 5/i.test(ua)) return "Nexus 5";
  if (/Android/i.test(ua)) return "Android device";
  return "Device";
}
async function updateDeviceInfo() {
  $("deviceModel").textContent = getDeviceName();
  $("browserInfo").textContent = getBrowserName();
  $("screenInfo").textContent = `${screen.width} × ${screen.height}`;
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const estimate = await navigator.storage.estimate();
      const quota = estimate.quota ? `${Math.round(estimate.quota / 1048576)} MB available quota` : "Supported";
      $("storageInfo").textContent = quota;
    } else {
      $("storageInfo").textContent = "Limited support";
    }
  } catch {
    $("storageInfo").textContent = "Unavailable";
  }
}
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.safeBootToastTimer);
  window.safeBootToastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
$("refreshButton").addEventListener("click", () => {
  updateDeviceInfo();
  showToast("Device information refreshed.");
});
$("backupButton").addEventListener("click", () => {
  const report = {
    product: "Android SafeBoot",
    version: "0.1 prototype",
    generatedAt: new Date().toISOString(),
    mode: "read-only website",
    device: getDeviceName(),
    browser: getBrowserName(),
    screen: `${screen.width}x${screen.height}`,
    backupStatus: "No phone backup created",
    limitations: [
      "This report is not a full device backup.",
      "A website cannot read protected Android app data or system partitions.",
      "No bootloader, recovery, or partition changes were made."
    ]
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Android-SafeBoot-status-report.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  $("backupStatus").textContent = "Status report downloaded (not a phone backup).";
  showToast("SafeBoot status report created.");
});
updateDeviceInfo();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
