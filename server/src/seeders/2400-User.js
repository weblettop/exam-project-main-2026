const bcrypt = require('bcrypt');
const CONSTANTS = require('../constants');

const TEST_PASSWORD = '123456';

module.exports = {
  up: async (queryInterface) => {
    const passwordHash = await bcrypt.hash(
      TEST_PASSWORD,
      CONSTANTS.SALT_ROUNDS
    );
    await queryInterface.bulkInsert(
      'Users',
      [
        {
          firstName: 'Test',
          lastName: 'Customer',
          displayName: 'customer',
          password: passwordHash,
          email: 'customer@mail.com',
          avatar: 'anon.png',
          role: 'customer',
          balance: 0,
          rating: 0,
        },
        {
          firstName: 'Test',
          lastName: 'Creator',
          displayName: 'creator',
          password: passwordHash,
          email: 'creator@mail.com',
          avatar: 'anon.png',
          role: 'creator',
          balance: 0,
          rating: 0,
        },
      ],
      {}
    );
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete(
      'User',
      { email: ['customer@mail.com', 'creator@mail.com'] },
      {}
    );
  },
};
