// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCBsW1Yy8URiluQnZmfaaG9sZpObPny0f8",
  authDomain: "login-web-39170.firebaseapp.com",
  projectId: "login-web-39170",
  storageBucket: "login-web-39170.firebasestorage.app",
  messagingSenderId: "855153814174",
  appId: "1:855153814174:web:cf09641015fb8cfc7b698f",
  measurementId: "G-MK5LEXWD7J"
};

// Inicializar Firebase (versión 8)
firebase.initializeApp(firebaseConfig);

// Inicializar Auth
const auth = firebase.auth();

// Evento del formulario de login
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "home.html"; 
    })
    .catch(err => {
      document.getElementById("mensaje").innerText = "Error: " + err.message;
    });
});
