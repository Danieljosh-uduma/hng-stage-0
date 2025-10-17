const timeElement = document.querySelector("time[data-testid='test-user-time']")
const time = Date.now()
timeElement.textContent = time + "ms"