import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import axios from "axios";

const API = "http://localhost:3000/reports";

function Table({ title, data }) {
  if (!data || data.length === 0) {
    return <p style={{ color: "gray" }}>No hay datos</p>;
  }

  const headers = Object.keys(data[0]);

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2 style={{ borderBottom: "1px solid #444" }}>{title}</h2>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "10px"
      }}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} style={{
                textAlign: "left",
                padding: "8px",
                borderBottom: "1px solid #666"
              }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {headers.map((h) => (
                <td key={h} style={{
                  padding: "8px",
                  borderBottom: "1px solid #222"
                }}>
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

  const loadData = async () => {
    try {
      const [
        sales,
        products,
        top,
        expensive,
        cte,
        view
      ] = await Promise.all([
        axios.get(`${API}/sales`),
        axios.get(`${API}/products`),
        axios.get(`${API}/top-products`),
        axios.get(`${API}/expensive-sales`),
        axios.get(`${API}/cte`),
        axios.get(`${API}/view`)
      ]);

      setData({
        sales: sales.data,
        products: products.data,
        top: top.data,
        expensive: expensive.data,
        cte: cte.data,
        view: view.data
      });

    } catch (err) {
      console.error(err);
    }
  };

  const createSale = async () => {
    try {
      await axios.post("http://localhost:3000/sale", {
        customer_id: 1,
        employee_id: 1,
        total: 5,
        items: [
          { product_id: 1, quantity: 1, price: 1.5 }
        ]
      });

      alert("Venta creada correctamente");
      loadData();

    } catch (err) {
      console.error(err);
      alert("Error en la transacción");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{
      background: "#1a1a1b",
      color: "white",
      padding: "20px",
      minHeight: "100vh",
      fontFamily: "Arial"
    }}>
      <h1>VENTAS-LOS3TIEMPOS</h1>

      <button
        onClick={createSale}
        style={{
          background: "#ff4500",
          color: "white",
          padding: "10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        Ejecutar Transacción
      </button>

      <Table title="JOIN - Ventas" data={data.sales} />
      <Table title="JOIN - Productos" data={data.products} />
      <Table title="GROUP BY + HAVING" data={data.top} />
      <Table title="SUBQUERY" data={data.expensive} />
      <Table title="CTE" data={data.cte} />
      <Table title="VIEW" data={data.view} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);