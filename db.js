const { Client } = require('pg');

const connectionConfig = {
    host: 'localhost',
    database: 'sample',
    password: '12345678',
    port: 5432, 
};

const client = new Client(connectionConfig);

async function connectToDatabase() {
    try {
        await client.connect();
        console.log('Successfully connected to the PostgreSQL database!');
    } catch (err) {
        console.error('Connection error', err);
    } 
}

connectToDatabase();
