import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";

const API = "http://localhost:3000/reports";

function Table({ title, data }) {
  if (!data || data.length === 0) {
    return <p>No hay datos</p>;
  }

  const headers = Object.keys(data[0]);

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2>{title}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} style={{ borderBottom: "1px solid white", padding: "8px" }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {headers.map((h) => (
                <td key={h} style={{ padding: "8px" }}>
                  {row[h]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const [data, setData] = useState({});

  const load = async () => {
    const results = await Promise.all([
      axios.get(`${API}/sales`),
      axios.get(`${API}/products`),
      axios.get(`${API}/top-products`),
      axios.get(`${API}/expensive-sales`),
      axios.get(`${API}/cte`),
      axios.get(`${API}/view`)
    ]);

    setData({
      sales: results[0].data,
      products: results[1].data,
      top: results[2].data,
      expensive: results[3].data,
      cte: results[4].data,
      view: results[5].data
    });
  };

  const createSale = async () => {
    await axios.post("http://localhost:3000/sale", {
      customer_id: 1,
      employee_id: 1,
      total: 5,
      items: [{ product_id: 1, quantity: 1, price: 1.5 }]
    });

    alert("Venta creada");
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ background: "#1a1a1b", color: "white", padding: "20px" }}>
      <h1>VENTAS-LOS3TIEMPOS</h1>

      <button onClick={createSale} style={{ marginBottom: "20px" }}>
        Crear venta
      </button>

      <Table title="JOIN Ventas" data={data.sales} />
      <Table title="JOIN Productos" data={data.products} />
      <Table title="GROUP BY" data={data.top} />
      <Table title="SUBQUERY" data={data.expensive} />
      <Table title="CTE" data={data.cte} />
      <Table title="VIEW" data={data.view} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);