const CUSTOMER_EMAIL = 'customer@mail.com';
const CREATOR_EMAIL = 'creator@mail.com';
const CUSTOMER_CARD = '4111111111111111';
const CREATOR_CARD = '5555555555554444';
const CREATOR_START_BALANCE = 500;

module.exports = {
  up: async (queryInterface) => {
    const customerId = await queryInterface.rawSelect(
      'Users',
      { where: { email: CUSTOMER_EMAIL } },
      'id'
    );
    const creatorId = await queryInterface.rawSelect(
      'Users',
      { where: { email: CREATOR_EMAIL } },
      'id'
    );
    if (!customerId || !creatorId) {
      throw new Error('Seed 2400-User must run before 2402-Bank-owner');
    }

    await queryInterface.bulkUpdate(
      'Banks',
      { userId: customerId },
      { cardNumber: CUSTOMER_CARD },
      {}
    );

    await queryInterface.bulkUpdate(
      'Banks',
      { userId: creatorId },
      { cardNumber: CREATOR_CARD },
      {}
    );
    await queryInterface.bulkUpdate(
      'Users',
      { balance: CREATOR_START_BALANCE },
      { id: creatorId },
      {}
    );
  },
  down: async (queryInterface) => {
    await queryInterface.bulkUpdate(
      'Banks',
      { userId: null },
      { cardNumber: [CUSTOMER_CARD, CREATOR_CARD] },
      {}
    );
    await queryInterface.bulkUpdate(
      'Users',
      { balance: 0 },
      { email: CREATOR_EMAIL },
      {}
    );
  },
};
