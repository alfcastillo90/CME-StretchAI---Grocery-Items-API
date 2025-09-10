const bcrypt = require('bcryptjs');

exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();
  
  // Hash passwords
  const saltRounds = 10;
  const hashedPassword1 = await bcrypt.hash('password123', saltRounds);
  const hashedPassword2 = await bcrypt.hash('demo456', saltRounds);
  const hashedPassword3 = await bcrypt.hash('test789', saltRounds);

  // Inserts seed entries
  return knex('users').insert([
    {
      id: 1,
      email: 'john.doe@cme-stretchai.com',
      password: hashedPassword1,
      created_at: new Date('2024-01-15T10:00:00Z'),
      updated_at: new Date('2024-01-15T10:00:00Z')
    },
    {
      id: 2,
      email: 'jane.smith@cme-stretchai.com',
      password: hashedPassword2,
      created_at: new Date('2024-01-16T14:30:00Z'),
      updated_at: new Date('2024-01-16T14:30:00Z')
    },
    {
      id: 3,
      email: 'mike.wilson@cme-stretchai.com',
      password: hashedPassword3,
      created_at: new Date('2024-01-17T09:15:00Z'),
      updated_at: new Date('2024-01-17T09:15:00Z')
    }
  ]);
};
