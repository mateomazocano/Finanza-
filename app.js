// Verificar sesión
function verificarSesion() {
  const session = localStorage.getItem("session");
  if (!session) {
    window.location.href = "index.html";
  }
}

verificarSesion();

function getMovimientos(userId) {
  return JSON.parse(localStorage.getItem(`movimientos_${userId}`)) || [];
}

function saveMovimientos(userId, data) {
  localStorage.setItem(`movimientos_${userId}`, JSON.stringify(data));
}

function agregarMovimiento() {
  const session = JSON.parse(localStorage.getItem("session"));
  const movimientos = getMovimientos(session.id);

  const nuevo = {
    id: Date.now(),
    userId: session.id,
    tipo: document.getElementById("tipo").value,
    categoria: document.getElementById("categoria").value,
    monto: parseFloat(document.getElementById("monto").value),
    fecha: document.getElementById("fecha").value
  };

  movimientos.push(nuevo);
  saveMovimientos(session.id, movimientos);
  location.reload();
}

function mostrarMovimientos() {
  const session = JSON.parse(localStorage.getItem("session"));
  const lista = document.getElementById("lista");
  if (!lista) return;

  const movimientos = getMovimientos(session.id);
  lista.innerHTML = "";

  let ingresos = 0;
  let gastos = 0;

  movimientos.forEach(m => {
    if (m.tipo === "ingreso") ingresos += m.monto;
    else gastos += m.monto;

    lista.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        ${m.tipo} - ${m.categoria} - $${m.monto}
        <button class="btn btn-sm btn-danger" onclick="eliminar(${m.id})">X</button>
      </li>
    `;
  });

  document.getElementById("balance").innerText =
    `Ingresos: $${ingresos} | Gastos: $${gastos} | Balance: $${ingresos - gastos}`;
}

function eliminar(id) {
  const session = JSON.parse(localStorage.getItem("session"));
  let movimientos = getMovimientos(session.id);
  movimientos = movimientos.filter(m => m.id !== id);
  saveMovimientos(session.id, movimientos);
  location.reload();
}

// ADMIN
function mostrarAdmin() {
  const lista = document.getElementById("listaAdmin");
  if (!lista) return;

  const movimientos = getMovimientos();
  lista.innerHTML = "";

  movimientos.forEach(m => {
    lista.innerHTML += `
      <li class="list-group-item">
        Usuario ${m.userId} - ${m.tipo} - ${m.categoria} - $${m.monto}
      </li>
    `;
  });
}

mostrarMovimientos();
mostrarAdmin();

// Mostrar saldo del usuario actual (calculado automáticamente)
function mostrarSaldoAdmin() {
  const session = JSON.parse(localStorage.getItem("session"));
  const movimientos = getMovimientos(session.id);
  
  let totalIngresos = 0;
  let totalGastos = 0;

  // Calcular total de ingresos y gastos del usuario actual
  movimientos.forEach(m => {
    if (m.tipo === "ingreso") {
      totalIngresos += m.monto;
    } else if (m.tipo === "gasto") {
      totalGastos += m.monto;
    }
  });

  const saldoTotal = totalIngresos - totalGastos;
  const saldoElement = document.getElementById("saldoAdmin");
  if (saldoElement) {
    saldoElement.innerText = "$" + saldoTotal.toFixed(2);
  }
}

mostrarSaldoAdmin();


// HISTORIAL DEL USUARIO ACTUAL
function mostrarHistorialAdmin() {
  const session = JSON.parse(localStorage.getItem("session"));
  const movimientos = getMovimientos(session.id);

  let html = `
    <div class="card p-5 shadow-lg" style="border-radius: 15px;">
      <h4 class="mb-4" style="font-size: 1.3rem;">Mis Movimientos</h4>
  `;

  if (movimientos.length === 0) {
    html += `
      <div style="text-align: center; padding: 2rem;">
        <p style="color: #9099a8; font-size: 1rem;">No tienes movimientos registrados</p>
      </div>
    `;
  } else {
    html += `<ul class="list-group list-group-flush">`;
    movimientos.forEach(m => {
      const colorBg = m.tipo === "ingreso" ? "rgba(46, 204, 113, 0.1)" : "rgba(255, 71, 87, 0.1)";
      const colorText = m.tipo === "ingreso" ? "#2ecc71" : "#ff4757";
      html += `
        <li class="list-group-item" style="background: ${colorBg}; border: none; border-bottom: 1px solid rgba(67, 135, 244, 0.2); padding: 1rem 0;">
          <div class="d-flex justify-content-between align-items-center">
            <div style="flex: 1;">
              <strong style="color: ${colorText}; font-size: 1rem;">${m.tipo.charAt(0).toUpperCase() + m.tipo.slice(1)}</strong>
              <span style="color: #e0e0e0; margin-left: 1rem; font-weight: 500;">${m.categoria}</span>
              <br>
              <small style="color: #9099a8; margin-top: 0.3rem; display: block;">${m.fecha}</small>
            </div>
            <div style="text-align: right;">
              <strong style="color: ${colorText}; font-size: 1.1rem;">$${m.monto.toFixed(2)}</strong>
            </div>
          </div>
        </li>
      `;
    });
    html += `</ul>`;
  }

  html += `</div>`;

  document.getElementById("contenidoAdmin").innerHTML = html;
}


// IR AL DASHBOARD
function irDashboard() {
  window.location.href = "dashboard.html";
}

// MOSTRAR TRANSFERENCIAS
function mostrarTransferencias() {
  const session = JSON.parse(localStorage.getItem("session"));
  let users = JSON.parse(localStorage.getItem("users")) || [];
  
  // Asegurar que todos los usuarios tengan número de cuenta
  users = users.map((user, index) => {
    if (!user.numeroCuenta) {
      user.numeroCuenta = "100000000" + (index + 1);
    }
    if (!user.tipoCuenta) {
      user.tipoCuenta = "corriente";
    }
    return user;
  });
  
  // Actualizar localStorage con los usuarios corregidos
  localStorage.setItem("users", JSON.stringify(users));
  
  // Obtener solo el usuario actual
  const usuarioActual = users.find(u => u.id === session.id);
  
  const html = `
    <div class="mb-5">
      <h4 style="font-size: 1.3rem; margin-bottom: 2rem;">Mi Información de Cuenta</h4>
      <div class="card p-4 shadow-lg" style="border-radius: 15px;">
        <div class="row">
          <div class="col-md-6">
            <p style="color: #9099a8; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 1rem; margin: 0;\">Titular</p>
            <h5 style="color: #e0e0e0; font-weight: 700; margin: 0; font-size: 1.2rem;">${usuarioActual.username}</h5>
          </div>
          <div class="col-md-6">
            <p style="color: #9099a8; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 1rem; margin: 0;\">Tipo de Cuenta</p>
            <h5 style="color: #80b1ff; font-weight: 700; margin: 0; font-size: 1.2rem; text-transform: capitalize;">${usuarioActual.tipoCuenta}</h5>
          </div>
        </div>
        <div class="mt-4 pt-4" style="border-top: 1px solid rgba(67, 135, 244, 0.3);">
          <p style="color: #9099a8; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 1rem; margin: 0;\">Número de Cuenta</p>
          <div style="background: linear-gradient(135deg, rgba(22, 33, 62, 0.8) 0%, rgba(26, 26, 46, 0.8) 100%); border: 1.5px solid rgba(67, 135, 244, 0.4); border-radius: 10px; padding: 1.5rem; text-align: center;\">
            <h5 style="text-align: center; margin: 0; font-family: 'Courier New', monospace; color: #80b1ff; font-weight: 600; font-size: 1.3rem; letter-spacing: 2px;\">${usuarioActual.numeroCuenta}</h5>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h4 style="font-size: 1.3rem; margin-bottom: 2rem;\u00a0 Realizar Transferencia</h4>
      <div class="card p-5 shadow-lg\" style="border-radius: 15px;\">
        <div class="row g-3">
          <div class="col-md-6">
            <label for="cuentaDestino" class="form-label" style="color: #9099a8; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;\">Número de Cuenta Destino</label>
            <input type="text" id="cuentaDestino" class="form-control" placeholder="Ej: 100000001">
          </div>
          <div class="col-md-6">
            <label for="tipoCtaDestino" class="form-label" style="color: #9099a8; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;\">Tipo de Cuenta</label>
            <select id="tipoCtaDestino" class="form-control">
              <option value="">Seleccione el tipo de cuenta</option>
              <option value="ahorros">Ahorros</option>
              <option value="corriente">Corriente</option>
            </select>
          </div>
          <div class="col-md-6">
            <label for="montoTransferencia" class="form-label\" style="color: #9099a8; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;\">Monto</label>
            <input type="number" id="montoTransferencia" class="form-control" placeholder="0.00" min="0" step="0.01">
          </div>
          <div class="col-md-6">
            <label style="color: transparent; font-size: 0.9rem; margin-bottom: 0.5rem; display: block;\">Enviar</label>
            <button class="btn btn-success w-100\" onclick="procesarTransferencia()" style="padding: 0.8rem; border-radius: 10px; font-weight: 600; font-size: 1rem;\">Enviar Dinero</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById("contenidoAdmin").innerHTML = html;
}

// PROCESAR TRANSFERENCIA
function procesarTransferencia() {
  const session = JSON.parse(localStorage.getItem("session"));
  const cuentaDestino = document.getElementById("cuentaDestino").value.trim();
  const tipoCtaDestino = document.getElementById("tipoCtaDestino").value;
  const monto = parseFloat(document.getElementById("montoTransferencia").value);
  
  // Validaciones básicas
  if (!cuentaDestino || !tipoCtaDestino || !monto || monto <= 0) {
    alert("Por favor completa todos los campos correctamente");
    return;
  }

  // Calcular saldo actual del usuario
  const movimientosActuales = getMovimientos(session.id);
  let saldoActual = 0;
  movimientosActuales.forEach(m => {
    if (m.tipo === "ingreso") {
      saldoActual += m.monto;
    } else if (m.tipo === "gasto") {
      saldoActual -= m.monto;
    }
  });

  // Validar que el saldo sea suficiente
  if (saldoActual <= 0) {
    alert("❌ No puedes realizar una transferencia.\n\nTu saldo es: $" + saldoActual.toFixed(2) + "\n\nDebes tener saldo disponible para transferir.");
    return;
  }

  if (saldoActual < monto) {
    alert("❌ Saldo insuficiente.\n\nTu saldo actual: $" + saldoActual.toFixed(2) + "\nMonto a transferir: $" + monto.toFixed(2) + "\nDificit: $" + (monto - saldoActual).toFixed(2));
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const usuarioDestino = users.find(u => u.numeroCuenta === cuentaDestino);

  if (!usuarioDestino) {
    alert("La cuenta destino no existe. Por favor verifica el número de cuenta.");
    return;
  }

  if (usuarioDestino.tipoCuenta !== tipoCtaDestino) {
    alert("El tipo de cuenta no coincide. Esta cuenta es de " + usuarioDestino.tipoCuenta);
    return;
  }

  // Mostrar loader
  const loaderOverlay = document.getElementById("loaderOverlay");
  if (loaderOverlay) {
    loaderOverlay.classList.add("active");
  }

  // Simular procesamiento
  setTimeout(() => {
    // Crear movimiento de salida para el usuario actual
    const movimientosActual = getMovimientos(session.id);
    movimientosActual.push({
      id: Date.now(),
      userId: session.id,
      tipo: "gasto",
      categoria: "Transferencia realizada a " + usuarioDestino.username,
      monto: monto,
      fecha: new Date().toISOString().split('T')[0]
    });
    saveMovimientos(session.id, movimientosActual);

    // Crear movimiento de entrada para el usuario destino
    const movimientosDestino = getMovimientos(usuarioDestino.id);
    movimientosDestino.push({
      id: Date.now(),
      userId: usuarioDestino.id,
      tipo: "ingreso",
      categoria: "Transferencia recibida de " + session.username,
      monto: monto,
      fecha: new Date().toISOString().split('T')[0]
    });
    saveMovimientos(usuarioDestino.id, movimientosDestino);

    // Ocultar loader
    if (loaderOverlay) {
      loaderOverlay.classList.remove("active");
    }

    // Mostrar mensaje de éxito
    const nuevoSaldo = saldoActual - monto;
    alert("✓ Transferencia realizada exitosamente\n\nA: " + usuarioDestino.username + "\nMonto: $" + monto.toFixed(2) + "\nTu nuevo saldo: $" + nuevoSaldo.toFixed(2));
    
    // Limpiar campos
    document.getElementById("cuentaDestino").value = "";
    document.getElementById("tipoCtaDestino").value = "";
    document.getElementById("montoTransferencia").value = "";
    
    // Actualizar saldo y mostrar el historial
    mostrarSaldoAdmin();
    setTimeout(() => {
      mostrarHistorialAdmin();
    }, 500);
  }, 2000); // Simular 2 segundos de procesamiento
}
