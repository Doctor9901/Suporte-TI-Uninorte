const { sequelize, testConnection } = require('../config/db');
const User = require('./User');
const Ticket = require('./Ticket');
const Comment = require('./Comment');

// Relationships
Comment.belongsTo(User, { as: 'user', foreignKey: 'userId' });
Comment.belongsTo(Ticket, { as: 'ticket', foreignKey: 'ticketId' });
Ticket.hasMany(Comment, { as: 'comments', foreignKey: 'ticketId' });
User.hasMany(Comment, { as: 'comments', foreignKey: 'userId' });

async function syncModels() {
  await testConnection();
  await sequelize.sync({ alter: true });
  console.log('[OK] Modelos sincronizados.');
}

module.exports = { sequelize, User, Ticket, Comment, syncModels };
