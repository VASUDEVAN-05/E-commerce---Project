export function getAuth() {
  return {
    userId: localStorage.getItem("userId") || null,
    token: localStorage.getItem("token") || null
  };
}

export function isLoggedIn() {
  return !!getAuth().userId;
}

export function logout() {
  localStorage.removeItem("userId");
  localStorage.removeItem("token");
  location.href = "index.html";
}

export function renderHeader(active = "") {
  const auth = getAuth();

  return `
  <header class="header">
    <div class="header-inner container">
      <a href="index.html" class="logo"><span class="pill">neo</span>shop</a>
      
      <button class="nav-toggle" id="navToggle">☰</button>

      <div class="search">
        <input id="q" placeholder="Search products..." />
        <button id="qBtn">Search</button>
      </div>

      <nav class="nav" id="navMenu">
        <a class="badge ${active==='home'?'chip active':''}" href="index.html">Home</a>
        <a class="badge ${active==='cart'?'chip active':''}" href="cart.html">Cart</a>
        <a class="badge ${active==='orders'?'chip active':''}" href="orders.html">Orders</a>
        <a class="badge ${active==='admin'?'chip active':''}" href="admin.html">Admin</a>
        ${auth.userId ? `
          <span class="badge">User: ${auth.userId}</span>
          <button id="logoutBtn" class="btn ghost small">Logout</button>
        ` : `
          <a class="badge ${active==='auth'?'chip active':''}" href="auth.html">Login / Register</a>
        `}
      </nav>
    </div>
  </header>`;
}

export function mountHeader(active) {
  const h = document.getElementById("app-header");
  h.innerHTML = renderHeader(active);

  // Nav toggle
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  // Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
  }
}

export function renderFooter() {
  return `<footer class="footer container">
    <div>© ${new Date().getFullYear()} neoshop • Demo front-end for your API</div>
  </footer>`;
}

export function mountFooter() {
  document.getElementById("app-footer").innerHTML = renderFooter();
}

export function bindSearch(handler) {
  const q = document.getElementById("q");
  const btn = document.getElementById("qBtn");
  if (!q || !btn) return;
  btn.addEventListener("click", () => handler(q.value.trim()));
  q.addEventListener("keydown", (e) => { if (e.key === 'Enter') handler(q.value.trim()); });
}
