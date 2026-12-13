require('dotenv').config();
const { sequelize } = require('./models');
const app = require('./app');
const port = process.env.PORT || 3000;

async function turnOn() {
    try {
        await sequelize.authenticate();
        console.log('Conectado ao PostgreSQL');
        app.listen(port, () => console.log(`API rodando na porta ${port}`));
    } catch (error) {
        console.error('Erro ao se conectar com o banco:',error.message);
        process.exit(1);
    }
};

turnOn();


