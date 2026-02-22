// Inicializar usuarios si no existen
if (!localStorage.getItem("users")) {
  const users = [
    { id: 1, username: "admin", password: "1234", role: "admin", numeroCuenta: "1000000001", tipoCuenta: "corriente" }
  ];
  localStorage.setItem("users", JSON.stringify(users));
}

// Función para generar número de cuenta automático basado en orden de registro
function generarNumeroCuenta() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const proximoId = users.length + 1;
  return "100000000" + proximoId;
}


// REGISTRO
function register() {
  const username = document.getElementById("newUsername").value.trim();
  const password = document.getElementById("newPassword").value.trim();
  const mensaje = document.getElementById("mensaje");

  if (!username || !password) {
    mensaje.classList.remove("d-none");
    mensaje.classList.add("alert-danger");
    mensaje.innerText = "Completa todos los campos";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users"));

  // Verificar si ya existe
  if (users.find(u => u.username === username)) {
    mensaje.classList.remove("d-none");
    mensaje.classList.add("alert-danger");
    mensaje.innerText = "El usuario ya existe";
    return;
  }

  // Crear nuevo usuario
  const newUser = {
    id: Date.now(),
    username: username,
    password: password,
    role: "admin",
    numeroCuenta: generarNumeroCuenta(),
    tipoCuenta: "corriente"
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // 🔥 Redirigir al login
  window.location.href = "index.html";
}


// LOGIN
function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (!username || !password) {
    errorMsg.classList.remove("d-none");
    errorMsg.innerText = "Completa todos los campos";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users"));
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    errorMsg.classList.remove("d-none");
    errorMsg.innerText = "Usuario o contraseña incorrectos";
    return;
  }

  // Guardar sesión
  localStorage.setItem("session", JSON.stringify(user));
  
  // Redirigir siempre al admin panel
  window.location.href = "admin.html";
}

// LOGOUT
function logout() {
  localStorage.removeItem("session");
  window.location.href = "index.html";
}

// IR A DASHBOARD
function irDashboard() {
  window.location.href = "dashboard.html";
}

// IR A ADMIN
function irAdmin() {
  window.location.href = "admin.html";
}

// VOLVER
function volverLogin() {
  window.location.href = "index.html";
}
