import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState(0); // 0 Dashboard,1 Trading,2 Portfolio,3 Analytics,4 Config
  const [themeDark, setThemeDark] = useState(true);

  const img = (name) => process.env.PUBLIC_URL + "/" + name;

  const handleLogin = (e) => {
    e?.preventDefault();
    setLoggedIn(true);
    setCurrentTab(0);
  };

  const switchTab = (i) => setCurrentTab(i);

  const toggleTheme = () => {
    setThemeDark((v) => !v);
    document.body.classList.toggle("dark");
  };

  const NavTabs = () => (
    <nav className="tabs-nav">
      <button className={`tabs-btn ${currentTab === 0 ? "active" : ""}`} onClick={() => switchTab(0)}>Dashboard</button>
      <button className={`tabs-btn ${currentTab === 1 ? "active" : ""}`} onClick={() => switchTab(1)}>Panel de Trading</button>
      <button className={`tabs-btn ${currentTab === 2 ? "active" : ""}`} onClick={() => switchTab(2)}>Portafolio</button>
      <button className={`tabs-btn ${currentTab === 3 ? "active" : ""}`} onClick={() => switchTab(3)}>Analytics</button>
      <button className={`tabs-btn ${currentTab === 4 ? "active" : ""}`} onClick={() => switchTab(4)}>Configuración</button>
    </nav>
  );

  const Dashboard = () => (
    <div>
      <div className="container">
        <div style={{ marginTop: 8, textAlign: "center" }}>
          {/* optional header hero */}
        </div>

        <div style={{ marginTop: 18 }} className="dashboard-row">
          <div className="dashboard-col">
            <div className="dashboard-label">Balance Total</div>
            <div className="dashboard-value">$45,231.89</div>
            <div style={{ opacity: 0.65, fontSize: ".97rem" }}>+20.1% desde ayer</div>
          </div>

          <div className="dashboard-col">
            <div className="dashboard-label">Ganancias Hoy</div>
            <div className="dashboard-value">$2,350.40</div>
            <div style={{ opacity: 0.65, fontSize: ".97rem" }}>+1.25% desde ayer</div>
          </div>

          <div className="dashboard-col">
            <div className="dashboard-label">Bots Activos</div>
            <div className="dashboard-value">8</div>
            <div style={{ opacity: 0.65, fontSize: ".97rem" }}>+2 desde ayer</div>
          </div>

          <div className="dashboard-col">
            <div className="dashboard-label">Retorno ROI</div>
            <div className="dashboard-value">18.2%</div>
            <div style={{ color: "#e15a5a" }}>-2.3% desde ayer</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 28 }}>
          <div className="dashboard-col" style={{ flex: 2 }}>
            <b>Configurar Nuevo Bot</b>
            <div style={{ marginTop: 22 }}>
              <div style={{ marginBottom: 8, fontWeight: 600 }}>Nombre del Bot</div>
              <input className="form-input" placeholder="Ej: Bot BTC Scalper" />
              <div style={{ margin: 10, fontWeight: 600 }}>Estrategia</div>
              <select className="form-input">
                <option>Selecciona una estrategia</option>
                <option>Breakout</option>
                <option>Scalping</option>
                <option>Hold</option>
              </select>
              <div style={{ marginTop: 10, fontWeight: 600 }}>Nivel de Riesgo: 5/10</div>
              <input type="range" min="1" max="10" defaultValue="5" style={{ width: "100%" }} />
              <div style={{ fontSize: ".96rem", color: "#297837", display: "flex", justifyContent: "space-between" }}>
                <span>Conservador</span><span>Moderado</span><span>Agresivo</span>
              </div>
              <button className="submit-btn" style={{ background: "var(--accent)", marginTop: 14 }}>Configurar Bot</button>
            </div>
          </div>

          <div className="dashboard-col" style={{ flex: 1 }}>
            <b>Ganancias Mensuales</b>
            <img src={img("Captura-de-pantalla-2025-10-21-142208.jpg")} alt="graf1" style={{ maxWidth: "100%", objectFit: "contain", marginTop: 10, borderRadius: 8 }} />
          </div>

          <div className="dashboard-col" style={{ flex: 1 }}>
            <b>Balance de Hoy</b>
            <img src={img("Captura-de-pantalla-2025-10-21-142238.jpg")} alt="graf2" style={{ maxWidth: "100%", objectFit: "contain", marginTop: 10, borderRadius: 8 }} />
          </div>
        </div>
      </div>
    </div>
  );

  const Trading = () => (
    <div className="container" style={{ marginTop: 18 }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
        <div className="dashboard-col" style={{ flex: 1 }}>
          <b>Panel de Trading</b>
          <div style={{ marginTop: 12 }}>
            <p style={{ opacity: 0.85 }}>Aquí iría el panel en tiempo real: posiciones, órdenes y control del bot.</p>
            <button className="submit-btn" style={{ background: "#2f855a" }}>Activar Bot</button>
          </div>
        </div>
        <div className="dashboard-col" style={{ flex: 1 }}>
          <b>Indicadores</b>
          <p style={{ marginTop: 12, opacity: 0.9 }}>EMA, SAR, Velas — visualización rápida</p>
        </div>
      </div>
    </div>
  );

  const Portfolio = () => (
    <div className="container">
      <div className="portfolio-area">
        <h3 style={{ textAlign: "left", marginTop: 0 }}>Mi Portafolio</h3>
        <table>
          <thead><tr>
            <th>Activo</th><th>Cantidad</th><th>Precio Promedio</th><th>Precio Actual</th><th>Ganancia/Pérdida</th><th>Valor Total</th>
          </tr></thead>
          <tbody>
            <tr>
              <td>BTC<br /><span style={{ fontSize: ".92em", color: "#8894ad" }}>Bitcoin</span></td>
              <td>1.25</td><td>$38,250</td><td>$42,850</td><td><span className="status-green">+12.0%</span></td><td>$53,562.50</td>
            </tr>
            <tr>
              <td>ETH<br /><span style={{ fontSize: ".92em", color: "#8894ad" }}>Ethereum</span></td>
              <td>15.5</td><td>$2,180</td><td>$2,450</td><td><span className="status-green">+12.4%</span></td><td>$37,975.00</td>
            </tr>
            <tr>
              <td>SOL<br /><span style={{ fontSize: ".92em", color: "#8894ad" }}>Solana</span></td>
              <td>120</td><td>$95</td><td>$108</td><td><span className="status-green">+13.7%</span></td><td>$12,960.00</td>
            </tr>
            <tr>
              <td>ADA<br /><span style={{ fontSize: ".92em", color: "#8894ad" }}>Cardano</span></td>
              <td>5000</td><td>$0.48</td><td>$0.52</td><td><span className="status-green">+8.3%</span></td><td>$2,600.00</td>
            </tr>
            <tr>
              <td>MATIC<br /><span style={{ fontSize: ".92em", color: "#8894ad" }}>Polygon</span></td>
              <td>2500</td><td>$0.85</td><td>$0.78</td><td><span className="status-red">-8.2%</span></td><td>$1,950.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const Analytics = () => (
    <div className="container">
      <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
        <div className="dashboard-col" style={{ minWidth: 320, flex: 1 }}>
          <b>Ganancias Mensuales</b>
          <img src={img("Captura-de-pantalla-2025-10-21-142208.jpg")} alt="Mensual" style={{ maxWidth: "100%", objectFit: "contain", marginTop: 12, borderRadius: 8 }} />
        </div>
        <div className="dashboard-col" style={{ minWidth: 320, flex: 1 }}>
          <b>Balance de Hoy</b>
          <img src={img("Captura-de-pantalla-2025-10-21-142238.jpg")} alt="Hoy" style={{ maxWidth: "100%", objectFit: "contain", marginTop: 12, borderRadius: 8 }} />
        </div>
      </div>
    </div>
  );

  const Settings = () => (
    <div className="container">
      <div className="portfolio-area" style={{ marginTop: 16 }}>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            <b>Apariencia</b>
            <div style={{ marginTop: 19 }}>
              <label style={{ fontSize: "1.05em" }}>
                <input type="checkbox" onChange={toggleTheme} checked={!themeDark ? true : false} />
                &nbsp;Modo Claro
              </label>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <b>Notificaciones</b>
            <div style={{ marginTop: 18 }}>
              <label><input type="checkbox" defaultChecked disabled /> Notificar operaciones</label><br />
              <label><input type="checkbox" defaultChecked disabled /> Alertas de ganancias</label><br />
              <label><input type="checkbox" defaultChecked disabled /> Alertas de pérdidas</label>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 28 }}>
          <b>Acciones</b>
          <div style={{ marginTop: 13 }}>
            <button style={{ marginRight: 8 }} onClick={() => alert("Datos exportados")}>Exportar Datos</button>
            <button style={{ marginRight: 8 }} onClick={() => alert("Sincronizado")}>Sincronizar Exchange</button>
            <button style={{ background: "#e15a5a", color: "#fff" }} onClick={() => alert("Todos los bots detenidos")}>Detener Todos los Bots</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${themeDark ? "dark" : ""}`}>
      <header>
        <div className="header-content">
          <span className="header-logo">
            <img src={img("Captura-de-pantalla-2025-10-21-142825.jpg")} alt="logo" style={{ height: 28 }} />
            BotTrading
          </span>
        </div>
      </header>

      {!loggedIn ? (
        <div>
          {/* Login view */}
          <div className="login-bg">
            <div className="welcome-box">
              <span className="header-logo">
                <img src={img("Captura-de-pantalla-2025-10-21-142825.jpg")} alt="logo" />
                <span>BotTrading</span>
              </span>
              <div className="welcome-title">Bienvenido de vuelta</div>
              <div className="welcome-desc">Gestiona tus operaciones de trading automatizado de forma inteligente y eficiente.</div>
              <div className="login-cards-row">
                <div className="login-card">
                  <div className="login-card-value">+24%</div>
                  <div className="login-card-label">Rentabilidad media</div>
                </div>
                <div className="login-card">
                  <div className="login-card-value">1,247</div>
                  <div className="login-card-label">Usuarios activos</div>
                </div>
              </div>
            </div>

            <div className="login-box">
              <form className="login-form" onSubmit={handleLogin}>
                <h2>Iniciar sesión</h2>
                <label className="form-label">Correo electrónico</label>
                <input className="form-input" type="email" required placeholder="tu@email.com" />
                <label className="form-label">Contraseña</label>
                <input className="form-input" type="password" required />
                <div className="form-row form-row-links">
                  <span>
                    <input className="remember-checkbox" type="checkbox" id="remember" />
                    <label htmlFor="remember" style={{ fontSize: ".98rem", opacity: .7, display: "inline" }}>Recuérdame</label>
                  </span>
                  <a href="#" className="form-link">¿Olvidaste tu contraseña?</a>
                </div>
                <button className="submit-btn" type="submit">Iniciar sesión</button>
                <div className="register-link">¿No tienes cuenta? <a className="form-link" href="#">Crear cuenta</a></div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <NavTabs />
          {currentTab === 0 && <Dashboard />}
          {currentTab === 1 && <Trading />}
          {currentTab === 2 && <Portfolio />}
          {currentTab === 3 && <Analytics />}
          {currentTab === 4 && <Settings />}
        </div>
      )}

      <div className="footer">© 2025 BotTrading. Todos los derechos reservados.</div>
    </div>
  );
}
