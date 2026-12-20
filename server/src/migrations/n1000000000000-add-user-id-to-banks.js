module.exports = {
  up: (queryInterface, Sequelize) =>
    queryInterface.addColumn('Banks', 'userId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'Users',
        key: 'id',
      },
      onDelete: 'SET NULL',
    }),

  down: (queryInterface) => queryInterface.removeColumn('Banks', 'userId'),
};
