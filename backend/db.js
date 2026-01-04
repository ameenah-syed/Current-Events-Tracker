const { Pool } = require('pg');

const pool = new Pool({
  user: 'ameenahsyed',
  password: '',
  host: 'localhost',
  port: 5432,
  database: 'story_tracker',
});

module.exports = pool;