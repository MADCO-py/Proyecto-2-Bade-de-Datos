const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false,
  }
);

const Category   = require("./Category")(sequelize);
const Supplier   = require("./Supplier")(sequelize);
const Product    = require("./Product")(sequelize);
const Customer   = require("./Customer")(sequelize);
const Employee   = require("./Employee")(sequelize);
const Sale       = require("./Sale")(sequelize);
const SaleDetail = require("./SaleDetail")(sequelize);
const User       = require("./User")(sequelize);

// Asociaciones Product
Product.belongsTo(Category, { foreignKey: "category_id", as: "category" });
Product.belongsTo(Supplier, { foreignKey: "supplier_id", as: "supplier" });

// Asociaciones Sale
Sale.belongsTo(Customer,  { foreignKey: "customer_id",  as: "customer"  });
Sale.belongsTo(Employee,  { foreignKey: "employee_id",  as: "employee"  });
Sale.hasMany(SaleDetail,  { foreignKey: "sale_id",      as: "details"   });

SaleDetail.belongsTo(Sale,    { foreignKey: "sale_id",    as: "sale"    });
SaleDetail.belongsTo(Product, { foreignKey: "product_id", as: "product" });

// Asociación User → Customer (opcional, rol_cliente)
User.belongsTo(Customer, { foreignKey: "customer_id", as: "customer" });

module.exports = {
  sequelize,
  Category,
  Supplier,
  Product,
  Customer,
  Employee,
  Sale,
  SaleDetail,
  User,
};
