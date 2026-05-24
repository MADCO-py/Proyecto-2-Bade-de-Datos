import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";

axios.defaults.withCredentials = true;

const API       = "http://localhost:3000";
const REPORTS   = `${API}/reports`;
const API_V1    = `${API}/api`;

// ─── Estilos base ────────────────────────────────────────────────────────────
const base = {
  app:    { background: "#1a1a1b", color: "white", padding: "20px", minHeight: "100vh", fontFamily: "Arial" },
  card:   { background: "#272729", borderRadius: "8px", padding: "20px", marginBottom: "24px" },
  btn:    { padding: "8px 16px", border: "none", borderRadius: "5px", cursor: "pointer", marginRight: "8px" },
  input:  { padding: "8px", borderRadius: "4px", border: "1px solid #555", background: "#333", color: "white", width: "100%", marginBottom: "10px", boxSizing: "border-box" },
  label:  { display: "block", marginBottom: "4px", fontSize: "13px", color: "#aaa" },
  error:  { color: "#ff6b6b", marginTop: "8px" },
  badge:  { display: "inline-block", padding: "2px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" },
};

const rolColor = { admin: "#ff4500", gerente: "#0079d3", vendedor: "#46d160", bodeguero: "#ff9800", cliente: "#9b59b6" };

// ─── Componente tabla genérica ────────────────────────────────────────────────
function Table({ title, data }) {
  if (!data || data.length === 0) return <p style={{ color: "#888" }}>Sin datos</p>;
  const headers = Object.keys(data[0]);
  return (
    <div style={{ marginBottom: "32px" }}>
      <h3 style={{ borderBottom: "1px solid #444", paddingBottom: "6px" }}>{title}</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>{headers.map(h => <th key={h} style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #555", color: "#ccc" }}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "#2a2a2c" }}>
              {headers.map(h => <td key={h} style={{ padding: "8px", borderBottom: "1px solid #333" }}>{String(row[h] ?? "")}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Pantalla de Login ────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API_V1}/login`, { username, password });
      onLogin(res.data.user);
    } catch (err) {
      setError(err.response?.data?.error || "Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ ...base.app, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...base.card, width: "360px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>VENTAS-LOS3TIEMPOS</h2>
        <form onSubmit={handleSubmit}>
          <label style={base.label}>Usuario</label>
          <input style={base.input} value={username} onChange={e => setUsername(e.target.value)} autoFocus required />
          <label style={base.label}>Contraseña</label>
          <input style={base.input} type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <p style={base.error}>{error}</p>}
          <button style={{ ...base.btn, background: "#ff4500", color: "white", width: "100%", marginTop: "8px" }} disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
        <p style={{ color: "#666", fontSize: "12px", marginTop: "16px", textAlign: "center" }}>
          admin / gerente / vendedor / bodeguero / cliente · contraseña: password123
        </p>
      </div>
    </div>
  );
}

// ─── Sección Reportes (admin/gerente) ────────────────────────────────────────
function ReportesSection() {
  const [data, setData] = useState({});
  const [desde, setDesde] = useState("2024-01-01");
  const [hasta, setHasta] = useState("2026-12-31");
  const [reporteVentas, setReporteVentas] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${REPORTS}/sales`),
      axios.get(`${REPORTS}/products`),
      axios.get(`${REPORTS}/top-products`),
      axios.get(`${REPORTS}/expensive-sales`),
      axios.get(`${REPORTS}/cte`),
      axios.get(`${REPORTS}/view`),
    ]).then(([s, p, t, e, c, v]) => {
      setData({ sales: s.data, products: p.data, top: t.data, expensive: e.data, cte: c.data, view: v.data });
    }).catch(console.error);
  }, []);

  const buscarReporte = async () => {
    try {
      const res = await axios.get(`${API_V1}/reportes/ventas?desde=${desde}&hasta=${hasta}`);
      setReporteVentas(res.data);
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  const topProductos = async () => {
    try {
      const res = await axios.get(`${API_V1}/reportes/top-productos?limite=5`);
      setData(d => ({ ...d, topProc: res.data }));
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div>
      <h2>Reportes</h2>
      <div style={base.card}>
        <h3>Reporte de Ventas por Fecha (Stored Procedure)</h3>
        <div style={{ display: "flex", gap: "10px", alignItems: "flex-end", flexWrap: "wrap" }}>
          <div><label style={base.label}>Desde</label><input style={{ ...base.input, width: "150px" }} type="date" value={desde} onChange={e => setDesde(e.target.value)} /></div>
          <div><label style={base.label}>Hasta</label><input style={{ ...base.input, width: "150px" }} type="date" value={hasta} onChange={e => setHasta(e.target.value)} /></div>
          <button style={{ ...base.btn, background: "#0079d3", color: "white", marginBottom: "10px" }} onClick={buscarReporte}>Buscar</button>
          <button style={{ ...base.btn, background: "#46d160", color: "black", marginBottom: "10px" }} onClick={topProductos}>Top 5 Productos (SP)</button>
        </div>
        {reporteVentas && <Table title="Resultado" data={reporteVentas} />}
        {data.topProc   && <Table title="Top Productos (SP)" data={data.topProc} />}
      </div>
      <Table title="JOIN — Ventas"        data={data.sales} />
      <Table title="JOIN — Productos"     data={data.products} />
      <Table title="GROUP BY + HAVING"    data={data.top} />
      <Table title="Subquery"             data={data.expensive} />
      <Table title="CTE"                  data={data.cte} />
      <Table title="Vista sales_summary"  data={data.view} />
    </div>
  );
}

// ─── Sección Productos (admin/gerente/bodeguero) ──────────────────────────────
function ProductosSection({ rol }) {
  const [products, setProducts] = useState([]);
  const [form, setForm]         = useState({ name: "", description: "", price: "", stock: "", category_id: "1", supplier_id: "1" });
  const [stockForm, setStockForm] = useState({ id: "", cantidad: "" });
  const [editId, setEditId]     = useState(null);

  const load = async () => {
    const res = await axios.get(`${API_V1}/products`);
    setProducts(res.data);
  };

  useEffect(() => { load(); }, []);

  const canEdit    = ["admin", "gerente"].includes(rol);
  const canStock   = ["admin", "bodeguero"].includes(rol);

  const guardar = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_V1}/products/${editId}`, form);
      } else {
        await axios.post(`${API_V1}/products`, form);
      }
      setForm({ name: "", description: "", price: "", stock: "", category_id: "1", supplier_id: "1" });
      setEditId(null);
      load();
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  const actualizarStock = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_V1}/productos/${stockForm.id}/stock`, { cantidad: parseInt(stockForm.cantidad) });
      alert("Stock actualizado");
      setStockForm({ id: "", cantidad: "" });
      load();
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div>
      <h2>Productos</h2>
      {canEdit && (
        <div style={base.card}>
          <h3>{editId ? "Editar" : "Nuevo"} Producto</h3>
          <form onSubmit={guardar}>
            {["name","description","price","stock","category_id","supplier_id"].map(f => (
              <div key={f}>
                <label style={base.label}>{f}</label>
                <input style={base.input} value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))} required={["name","price","stock"].includes(f)} />
              </div>
            ))}
            <button style={{ ...base.btn, background: "#ff4500", color: "white" }}>{editId ? "Actualizar" : "Crear"}</button>
            {editId && <button type="button" style={{ ...base.btn, background: "#555", color: "white" }} onClick={() => { setEditId(null); setForm({ name: "", description: "", price: "", stock: "", category_id: "1", supplier_id: "1" }); }}>Cancelar</button>}
          </form>
        </div>
      )}
      {canStock && (
        <div style={base.card}>
          <h3>Ajustar Stock (Stored Procedure)</h3>
          <form onSubmit={actualizarStock} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <div style={{ flex: 1 }}><label style={base.label}>Product ID</label><input style={base.input} value={stockForm.id} onChange={e => setStockForm(p => ({ ...p, id: e.target.value }))} placeholder="Ej: 1" required /></div>
            <div style={{ flex: 1 }}><label style={base.label}>Cantidad (+/-)</label><input style={base.input} type="number" value={stockForm.cantidad} onChange={e => setStockForm(p => ({ ...p, cantidad: e.target.value }))} placeholder="Ej: -5" required /></div>
            <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: "10px" }}>
              <button style={{ ...base.btn, background: "#ff9800", color: "black" }}>Ajustar Stock</button>
            </div>
          </form>
        </div>
      )}
      <div style={base.card}>
        <h3>Lista de Productos</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["ID","Nombre","Precio","Stock","Categoría","Proveedor", canEdit ? "Acción" : ""].filter(Boolean).map(h => (
                <th key={h} style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #555", color: "#ccc" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.product_id} style={{ background: i % 2 === 0 ? "transparent" : "#2a2a2c" }}>
                <td style={{ padding: "8px" }}>{p.product_id}</td>
                <td style={{ padding: "8px" }}>{p.name}</td>
                <td style={{ padding: "8px" }}>${Number(p.price).toFixed(2)}</td>
                <td style={{ padding: "8px", color: p.stock < 10 ? "#ff6b6b" : "inherit" }}>{p.stock}</td>
                <td style={{ padding: "8px" }}>{p.category?.name || p.category_id}</td>
                <td style={{ padding: "8px" }}>{p.supplier?.name || p.supplier_id}</td>
                {canEdit && (
                  <td style={{ padding: "8px" }}>
                    <button style={{ ...base.btn, background: "#0079d3", color: "white", padding: "4px 10px" }}
                      onClick={() => { setEditId(p.product_id); setForm({ name: p.name, description: p.description || "", price: p.price, stock: p.stock, category_id: p.category_id, supplier_id: p.supplier_id }); }}>
                      Editar
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Sección Ventas (admin/vendedor) ──────────────────────────────────────────
function VentasSection() {
  const [clientes, setClientes]     = useState([]);
  const [clienteId, setClienteId]   = useState("");
  const [empleadoId, setEmpleadoId] = useState("1");
  const [items, setItems]           = useState([{ product_id: "", quantity: 1 }]);
  const [historial, setHistorial]   = useState(null);
  const [clienteHist, setClienteHist] = useState("");

  useEffect(() => {
    axios.get(`${API_V1}/customers`).then(r => setClientes(r.data)).catch(console.error);
  }, []);

  const addItem = () => setItems(p => [...p, { product_id: "", quantity: 1 }]);
  const updateItem = (i, field, val) => setItems(p => p.map((it, idx) => idx === i ? { ...it, [field]: val } : it));

  const registrar = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_V1}/ventas`, {
        cliente_id: parseInt(clienteId),
        empleado_id: parseInt(empleadoId),
        productos: items.map(it => ({ product_id: parseInt(it.product_id), quantity: parseInt(it.quantity) })),
      });
      alert("Venta registrada. ID: " + res.data.venta_id);
      setItems([{ product_id: "", quantity: 1 }]);
    } catch (err) {
      alert(err.response?.data?.error || "Error al registrar venta");
    }
  };

  const verHistorial = async () => {
    try {
      const res = await axios.get(`${API_V1}/clientes/${clienteHist}/historial`);
      setHistorial(res.data);
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div>
      <h2>Ventas</h2>
      <div style={base.card}>
        <h3>Registrar Venta (Stored Procedure)</h3>
        <form onSubmit={registrar}>
          <label style={base.label}>Cliente</label>
          <select style={{ ...base.input }} value={clienteId} onChange={e => setClienteId(e.target.value)} required>
            <option value="">-- Seleccionar --</option>
            {clientes.map(c => <option key={c.customer_id} value={c.customer_id}>{c.name}</option>)}
          </select>
          <label style={base.label}>Employee ID</label>
          <input style={base.input} value={empleadoId} onChange={e => setEmpleadoId(e.target.value)} required />
          <h4 style={{ marginBottom: "8px" }}>Productos</h4>
          {items.map((it, i) => (
            <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
              <input style={{ ...base.input, flex: 2, marginBottom: 0 }} placeholder="Product ID" value={it.product_id} onChange={e => updateItem(i, "product_id", e.target.value)} required />
              <input style={{ ...base.input, flex: 1, marginBottom: 0 }} type="number" min="1" placeholder="Cantidad" value={it.quantity} onChange={e => updateItem(i, "quantity", e.target.value)} required />
            </div>
          ))}
          <button type="button" style={{ ...base.btn, background: "#555", color: "white", marginBottom: "12px" }} onClick={addItem}>+ Agregar ítem</button>
          <br />
          <button style={{ ...base.btn, background: "#ff4500", color: "white" }}>Registrar Venta</button>
        </form>
      </div>
      <div style={base.card}>
        <h3>Historial de Cliente (Stored Procedure)</h3>
        <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
          <div style={{ flex: 1 }}>
            <label style={base.label}>Customer ID</label>
            <input style={{ ...base.input, marginBottom: 0 }} value={clienteHist} onChange={e => setClienteHist(e.target.value)} placeholder="Ej: 1" />
          </div>
          <button style={{ ...base.btn, background: "#0079d3", color: "white", marginBottom: "1px" }} onClick={verHistorial}>Ver Historial</button>
        </div>
        {historial && <div style={{ marginTop: "16px" }}><Table title="Historial" data={historial} /></div>}
      </div>
    </div>
  );
}

// ─── Aplicación Principal ─────────────────────────────────────────────────────
function App() {
  const [user, setUser]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState("productos");

  // Verificar sesión al cargar
  useEffect(() => {
    axios.get(`${API_V1}/me`)
      .then(res => setUser(res.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await axios.post(`${API_V1}/logout`);
    setUser(null);
  };

  if (loading) return <div style={{ ...base.app, display: "flex", alignItems: "center", justifyContent: "center" }}><p>Cargando...</p></div>;
  if (!user)   return <LoginScreen onLogin={u => { setUser(u); setActiveTab("productos"); }} />;

  const rol = user.rol;
  const tabs = [
    rol !== "bodeguero" && rol !== "cliente" ? { id: "reportes",  label: "Reportes" }  : null,
    ["admin","gerente","vendedor","bodeguero","cliente"].includes(rol) ? { id: "productos", label: "Productos" } : null,
    ["admin","vendedor"].includes(rol)                                 ? { id: "ventas",    label: "Ventas" }    : null,
  ].filter(Boolean);

  return (
    <div style={base.app}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", borderBottom: "1px solid #333", paddingBottom: "16px" }}>
        <h1 style={{ margin: 0 }}>VENTAS-LOS3TIEMPOS</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ ...base.badge, background: rolColor[rol] || "#555", color: "white" }}>{rol}</span>
          <span style={{ color: "#aaa" }}>{user.username}</span>
          <button style={{ ...base.btn, background: "#333", color: "white" }} onClick={handleLogout}>Salir</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: "24px", display: "flex", gap: "8px" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            style={{ ...base.btn, background: activeTab === t.id ? "#ff4500" : "#333", color: "white" }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Contenido según tab y rol */}
      {activeTab === "reportes"  && ["admin","gerente"].includes(rol)                                  && <ReportesSection />}
      {activeTab === "productos" && ["admin","gerente","vendedor","bodeguero","cliente"].includes(rol) && <ProductosSection rol={rol} />}
      {activeTab === "ventas"    && ["admin","vendedor"].includes(rol)                                 && <VentasSection />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
