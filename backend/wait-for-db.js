const mysql = require('mysql2');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitForDB() {
  const config = {
    host: 'db',
    user: 'root',
    password: 'rootpass',
    database: 'microdb'
  };

  let retries = 10;

  while (retries) {
    try {
      const connection = mysql.createConnection(config);
      await connection.promise().connect();
      console.log('MySQL est prêt !');
      connection.end();
      return true;
    } catch (err) {
      retries -= 1;
      console.log('Attente de MySQL... Tentatives restantes :', retries);
      await sleep(3000);
    }
  }

  throw new Error('Impossible de se connecter à MySQL après plusieurs tentatives.');
}

waitForDB()
  .then(() => require('./server'))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
