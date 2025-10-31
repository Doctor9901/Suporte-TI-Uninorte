const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/db');

class Comment extends Model {}

Comment.init({
  id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
  content: { type: DataTypes.TEXT, allowNull: false },
  ticketId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
  userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false }
}, {
  sequelize,
  modelName: 'Comment',
  tableName: 'comments',
  timestamps: true
});

module.exports = Comment;