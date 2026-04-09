import Express from 'express';
import mongoose, { Schema } from 'mongoose';
import cors from "cors";



// Criando o servidor Express
const server = Express();
server.use(Express.json())

// libera geral (modo fácil)
server.use(cors()); 

// Conectando ao MongoDB
mongoose.connect('mongodb+srv://leandrodsilsantos_db_user:iL1l5lVi20HHzkfQ@nodeapi.z0lhvfr.mongodb.net/Usuarios?appName=nodeapi').then(() => {
    console.log('Conexão com o MongoDB estabelecida com sucesso!');
}).catch((error) => {
    console.error('Erro ao conectar ao MongoDB:', error);
});


// Definindo o modelo de usuário
const usuarioSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, unique: true, required: true }
},
    { timestamps: true });
    // Criando o modelo de usuário
const Usuario = mongoose.model('Usuario', usuarioSchema);


// Rota de teste para verificar se o servidor está funcionando
server.listen(3000, () => {
    console.log('Server API está rodando na porta 3000')
});

// Rota para criar um novo usuário
server.post('/usuario', async (request, response) => {
    const usuarioCriado = await Usuario.create(request.body);
    response.json(usuarioCriado);
});

// Rota para listar todos os usuários
server.get('/usuario', async (request, response) => {
    const usuariosDoBanco = await Usuario.find();
    response.json(usuariosDoBanco);
});




