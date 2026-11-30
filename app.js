const form = document.getElementById("attendance-form");
const attendedInput = document.getElementById("attended");
const totalInput = document.getElementById("total");
const targetInput = document.getElementById("target");
const results = document.getElementById("results");
const STORAGE_KEY = "studentAttendanceCalculator_v1";

function saveInputs() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    attended: attendedInput.value,
    total: totalInput.value,
    target: targetInput.value
  }));
}

function calculate(event) {
  if (event) event.preventDefault();

  const attended = Number(attendedInput.value);
  const total = Number(totalInput.value);
  const target = Number(targetInput.value);

  if (!Number.isInteger(attended) || !Number.isInteger(total) ||
      attended < 0 || total < 0 || attended > total) {
    alert("Please enter valid whole numbers. Classes attended cannot exceed total classes.");
    return;
  }
  if (!Number.isFinite(target) || target < 1 || target > 100) {
    alert("Required attendance must be between 1 and 100.");
    return;
  }

  const percentage = total === 0 ? 0 : (attended / total) * 100;
  const meetsTarget = percentage >= target;
  let needed;
  let neededNote;

  if (meetsTarget) {
    needed = 0;
    neededNote = "You have already reached your target";
  } else if (target === 100) {
    needed = "Not possible";
    neededNote = "A missed class cannot be recovered to 100%";
  } else if (total === 0) {
    needed = 1;
    neededNote = "Attend the next class";
  } else {
    needed = Math.ceil((target * total / 100 - attended) / (1 - target / 100));
    neededNote = `Attend the next ${needed} classes without absence`;
  }

  let canMiss = 0;
  let missNote = "Your current attendance is below target";
  if (meetsTarget && total > 0) {
    canMiss = Math.max(0, Math.floor((attended / (target / 100)) - total + 1e-9));
    missNote = canMiss === 0 ? "Avoid missing the next class" : `Before falling below ${target}%`;
  } else if (total === 0) {
    missNote = "Enter classes to calculate this";
  }

  document.getElementById("percentage").textContent = `${percentage.toFixed(2)}%`;
  document.getElementById("ring-value").textContent = `${percentage.toFixed(0)}%`;
  document.getElementById("ring").style.setProperty("--progress", `${Math.min(100, percentage)}%`);
  document.getElementById("ring").setAttribute("aria-label", `Attendance ${percentage.toFixed(2)} percent`);
  document.getElementById("status").textContent = meetsTarget ? "Target reached" : "Below target";
  document.getElementById("status").classList.toggle("good", meetsTarget);
  document.getElementById("summary").textContent =
    `${attended} out of ${total} classes attended. Your required target is ${target}%.`;
  document.getElementById("needed").textContent = needed;
  document.getElementById("needed-note").textContent = neededNote;
  document.getElementById("can-miss").textContent = canMiss;
  document.getElementById("miss-note").textContent = missNote;
  results.hidden = false;
  saveInputs();
}

form.addEventListener("submit", calculate);
document.getElementById("reset").addEventListener("click", () => {
  form.reset();
  attendedInput.value = "";
  totalInput.value = "";
  targetInput.value = "75";
  results.hidden = true;
  localStorage.removeItem(STORAGE_KEY);
});

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved) {
    attendedInput.value = saved.attended ?? "";
    totalInput.value = saved.total ?? "";
    targetInput.value = saved.target ?? "75";
    if (attendedInput.value !== "" && totalInput.value !== "") calculate();
  }
} catch {
  localStorage.removeItem(STORAGE_KEY);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
