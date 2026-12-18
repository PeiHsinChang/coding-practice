const { Client } = require('pg');

async function checkConnection() {
  const client = new Client();
  await client.connect();
  try {
    const { rows } = await client.query('SELECT 1 AS num;');
    console.log(rows);
  } finally {
    await client.end();
  }
}

checkConnection().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
