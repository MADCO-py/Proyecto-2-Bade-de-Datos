const pool = require("../db");

module.exports = {

  // 1. JOIN: ventas con cliente y empleado
  getSalesWithDetails: async () => {
    const query = `
      SELECT 
        s.sale_id,
        c.name AS customer,
        e.name AS employee,
        s.sale_date,
        s.total
      FROM sales s
      JOIN customers c ON s.customer_id = c.customer_id
      JOIN employees e ON s.employee_id = e.employee_id
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  // 2. JOIN: productos con categoría y proveedor
  getProductsFull: async () => {
    const query = `
      SELECT 
        p.name,
        p.price,
        c.name AS category,
        s.name AS supplier
      FROM products p
      JOIN categories c ON p.category_id = c.category_id
      JOIN suppliers s ON p.supplier_id = s.supplier_id
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  // 3. GROUP BY + HAVING
  getTopProducts: async () => {
    const query = `
      SELECT 
        p.name,
        SUM(sd.quantity) AS total_sold
      FROM sale_details sd
      JOIN products p ON sd.product_id = p.product_id
      GROUP BY p.name
      HAVING SUM(sd.quantity) > 2
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  // 4. SUBQUERY
  getExpensiveSales: async () => {
    const query = `
      SELECT * FROM sales
      WHERE total > (
        SELECT AVG(total) FROM sales
      )
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  // 5. CTE
  getSalesCTE: async () => {
    const query = `
      WITH total_sales AS (
        SELECT customer_id, SUM(total) AS total_spent
        FROM sales
        GROUP BY customer_id
      )
      SELECT c.name, t.total_spent
      FROM total_sales t
      JOIN customers c ON t.customer_id = c.customer_id
    `;
    const result = await pool.query(query);
    return result.rows;
  },

  // 6. VIEW
  getSalesFromView: async () => {
    const result = await pool.query("SELECT * FROM sales_summary");
    return result.rows;
  }

};