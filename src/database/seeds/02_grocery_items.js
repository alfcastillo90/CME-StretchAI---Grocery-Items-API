exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('grocery_items').del();

  // Inserts seed entries
  return knex('grocery_items').insert([
    // John Doe's items
    {
      id: 1,
      user_id: 1,
      name: 'Apples',
      quantity: 5,
      store: 'Woolworths',
      created_at: new Date('2024-01-15T10:30:00Z'),
      updated_at: new Date('2024-01-15T10:30:00Z')
    },
    {
      id: 2,
      user_id: 1,
      name: 'Milk',
      quantity: 2,
      store: 'Coles',
      created_at: new Date('2024-01-15T11:00:00Z'),
      updated_at: new Date('2024-01-15T11:00:00Z')
    },
    {
      id: 3,
      user_id: 1,
      name: 'Bread',
      quantity: 3,
      store: 'Woolworths',
      created_at: new Date('2024-01-16T08:15:00Z'),
      updated_at: new Date('2024-01-16T08:15:00Z')
    },
    {
      id: 4,
      user_id: 1,
      name: 'Bananas',
      quantity: 8,
      store: 'Coles',
      created_at: new Date('2024-01-16T14:20:00Z'),
      updated_at: new Date('2024-01-16T14:20:00Z')
    },
    {
      id: 5,
      user_id: 1,
      name: 'Eggs',
      quantity: 12,
      store: 'Woolworths',
      created_at: new Date('2024-01-17T09:45:00Z'),
      updated_at: new Date('2024-01-17T09:45:00Z')
    },

    // Jane Smith's items
    {
      id: 6,
      user_id: 2,
      name: 'Apples',
      quantity: 3,
      store: 'Coles',
      created_at: new Date('2024-01-16T15:00:00Z'),
      updated_at: new Date('2024-01-16T15:00:00Z')
    },
    {
      id: 7,
      user_id: 2,
      name: 'Chicken',
      quantity: 2,
      store: 'Woolworths',
      created_at: new Date('2024-01-16T15:30:00Z'),
      updated_at: new Date('2024-01-16T15:30:00Z')
    },
    {
      id: 8,
      user_id: 2,
      name: 'Rice',
      quantity: 1,
      store: 'Coles',
      created_at: new Date('2024-01-17T10:00:00Z'),
      updated_at: new Date('2024-01-17T10:00:00Z')
    },
    {
      id: 9,
      user_id: 2,
      name: 'Tomatoes',
      quantity: 6,
      store: 'Woolworths',
      created_at: new Date('2024-01-17T11:15:00Z'),
      updated_at: new Date('2024-01-17T11:15:00Z')
    },
    {
      id: 10,
      user_id: 2,
      name: 'Milk',
      quantity: 1,
      store: 'Coles',
      created_at: new Date('2024-01-17T16:30:00Z'),
      updated_at: new Date('2024-01-17T16:30:00Z')
    },

    // Mike Wilson's items
    {
      id: 11,
      user_id: 3,
      name: 'Apples',
      quantity: 4,
      store: 'Woolworths',
      created_at: new Date('2024-01-17T12:00:00Z'),
      updated_at: new Date('2024-01-17T12:00:00Z')
    },
    {
      id: 12,
      user_id: 3,
      name: 'Beef',
      quantity: 1,
      store: 'Coles',
      created_at: new Date('2024-01-17T12:30:00Z'),
      updated_at: new Date('2024-01-17T12:30:00Z')
    },
    {
      id: 13,
      user_id: 3,
      name: 'Pasta',
      quantity: 2,
      store: 'Woolworths',
      created_at: new Date('2024-01-17T13:00:00Z'),
      updated_at: new Date('2024-01-17T13:00:00Z')
    },
    {
      id: 14,
      user_id: 3,
      name: 'Cheese',
      quantity: 1,
      store: 'Coles',
      created_at: new Date('2024-01-17T13:30:00Z'),
      updated_at: new Date('2024-01-17T13:30:00Z')
    },
    {
      id: 15,
      user_id: 3,
      name: 'Bananas',
      quantity: 5,
      store: 'Woolworths',
      created_at: new Date('2024-01-17T14:00:00Z'),
      updated_at: new Date('2024-01-17T14:00:00Z')
    }
  ]);
};
