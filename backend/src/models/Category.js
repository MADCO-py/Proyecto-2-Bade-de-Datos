const { DataTypes } = require("sequelize");

module.exports = (sequelize) =>
  sequelize.define(
    "Category",
    {
      category_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name:        { type: DataTypes.STRING(100), allowNull: false },
      description: { type: DataTypes.TEXT },
    },
    { tableName: "categories", timestamps: false }
  );
