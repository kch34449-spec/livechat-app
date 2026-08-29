importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyA-YGLiyn_6xLQuEy94o8Cwz20kWdAXbUM",
  authDomain: "mychatapp-a744c.firebaseapp.com",
  databaseURL: "https://mychatapp-a744c-default-rtdb.firebaseio.com",
  projectId: "mychatapp-a744c",
  storageBucket: "mychatapp-a744c.firebasestorage.app",
  messagingSenderId: "809650716148",
  appId: "1:809650716148:web:91706600d3cf678b75cda1",
  measurementId: "G-SFM7BTS9PY"
});

const messaging = firebase.messaging();

// بیک گراؤنڈ میں نوٹیفکیشن شو کرنے کا فنکشن
messaging.onBackgroundMessage(function(payload) {
  const notificationTitle = payload.data ? payload.data.title : (payload.notification ? payload.notification.title : 'Revive Call!');
  const notificationOptions = {
    body: payload.data ? payload.data.body : (payload.notification ? payload.notification.body : 'Someone called you in chat!'),
    icon: payload.data ? payload.data.icon : 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEja7p_Zl5j8sJgNqF8zH2s1V7kK8x9L2m3N4p5Q6r7S8t9U0v1W2x3Y4z5A6B7C8D9E0F1G2H3I4J5K6L7M8N9O0P1Q2R3S4T5U6V7W8X9Y0Z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5/s1600/148835.jpg',
    badge: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEja7p_Zl5j8sJgNqF8zH2s1V7kK8x9L2m3N4p5Q6r7S8t9U0v1W2x3Y4z5A6B7C8D9E0F1G2H3I4J5K6L7M8N9O0P1Q2R3S4T5U6V7W8X9Y0Z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5/s1600/148835.jpg',
    vibrate: [200, 100, 200]
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// نوٹیفکیشن پر ٹیپ کرنے سے ایپ اوپن ہونا
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (let i = 0; i < clientList.length; i++) {
        let client = clientList[i];
        if (client.url && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('./');
      }
    })
  );
});