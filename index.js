function updateTime() {
  const timeElement = document.getElementById("time");
  if (timeElement) {
    timeElement.textContent = Date.now();
  }
}

// Run once immediately
updateTime();

// Then update every second
setInterval(updateTime, 1000);
