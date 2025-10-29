const knex = require('knex');
const dotenv = require('dotenv');
dotenv.config();

const db = knex({
  client: 'mysql2',
  connection: {
    host: '127.0.0.1',
    port: 3306,
    user: 'user',
    password: 'unifeob@123',
    database: 'mysql_estudo',
    multipleStatements: true 
  },
});

async function createDatabaseAndTables() {
  try {
   
  
    await db.raw(`
     CREATE TABLE IF NOT EXISTS ordens_servico ( id INT AUTO_INCREMENT
      PRIMARY KEY, cliente_nome VARCHAR(255) NOT NULL, equipamento
      VARCHAR(200) NOT NULL, descricao_problema TEXT NOT NULL, status
      VARCHAR(50) NOT NULL DEFAULT 'Aberto', data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP );
    
    `);

    console.log('Tabelas criadas com sucesso!');
    await db.destroy();

  } catch (err) {
    console.error('Erro ao criar o banco ou tabelas:', err);
  }
}

createDatabaseAndTables();
