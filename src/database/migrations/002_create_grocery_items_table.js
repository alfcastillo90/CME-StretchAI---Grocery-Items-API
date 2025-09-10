exports.up = function(knex) {
  return knex.schema.createTable('grocery_items', function(table) {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.string('name').notNullable();
    table.integer('quantity').notNullable();
    table.string('store').notNullable();
    table.timestamps(true, true);
    
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.index(['user_id', 'name']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('grocery_items');
};
