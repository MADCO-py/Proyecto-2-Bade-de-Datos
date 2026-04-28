const pool = require("../db");

module.exports = {

  createSale: async (sale) => {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const saleResult = await client.query(
        "INSERT INTO sales (customer_id, employee_id, total) VALUES ($1, $2, $3) RETURNING sale_id",
        [sale.customer_id, sale.employee_id, sale.total]
      );

      const saleId = saleResult.rows[0].sale_id;

      for (let item of sale.items) {
        await client.query(
          "INSERT INTO sale_details (sale_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)",
          [saleId, item.product_id, item.quantity, item.price]
        );

        await client.query(
          "UPDATE products SET stock = stock - $1 WHERE product_id = $2",
          [item.quantity, item.product_id]
        );
      }

      await client.query("COMMIT");
      return { success: true };

    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

};