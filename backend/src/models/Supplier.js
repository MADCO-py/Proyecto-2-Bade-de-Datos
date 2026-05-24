const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Supplier",
    {
      supplier_id:  { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name:         { type: DataTypes.STRING(150), allowNull: false },
      contact_name: { type: DataTypes.STRING(150) },
      phone:        { type: DataTypes.STRING(20) },
      email:        { type: DataTypes.STRING(150) },
    },
    { tableName: "suppliers", timestamps: false }
  );
