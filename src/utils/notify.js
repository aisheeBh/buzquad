export function requestNotificationPermission() {
  if ('Notification' in window) {
    Notification.requestPermission()
  }
}

export function showNotification(title, body) {
  if (Notification.permission === 'granted') {
    new Notification(title, { body })
  } else {
    alert(`${title}: ${body}`)
  }
}
