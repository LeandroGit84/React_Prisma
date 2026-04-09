import './App.css'
import { useState } from 'react'
import UserCard from './components/UserCard';
import axios from 'axios';
import { useEffect } from "react";


// O componente App é o componente principal da aplicação, onde os usuários podem ser cadastrados e listados
const App = () => {
    const [name, setName] = useState('Guto');
    const [email, setEmail] = useState('guto@guto.com');
    const [age, setAge] = useState(25);
    const [users, setUsers] = useState([]);


    // useEffect para buscar os usuários do backend quando o componente for montado

    useEffect(() => {
        async function buscarUsuarios() {
            try {
                const response = await axios.get('http://localhost:3000/usuario');
                console.log(response.data);
                setUsers(response.data);

                /*const response = await axios.get('http://localhost:3000/usuario');
                setUsers(response.data);*/

            } catch (error) {
                console.error('Erro ao buscar usuários:', error);
            }
        }
        buscarUsuarios();
    }, []);


    // handleSubmit é a função que é chamada quando o formulário é submetido, ela adiciona um novo usuário à lista de usuários
    async function handleSubmit(event) {
        event.preventDefault()
        await axios.post('http://localhost:3000/usuario', {
            name,
            email,
            age
        });



      

        setUsers([...users, newUsers])
        console.log({ users })
    }

    return (
        <div className="app">
            <h1>Cadastro de Usuários</h1>

            <form onSubmit={handleSubmit}>
                <input type="text"
                    value={name}
                    onChange={event => setName(event.target.value)} placeholder="Nome" />

                <input type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)} placeholder="Email" />

                <input type="number"
                    value={age}
                    onChange={event => setAge(event.target.value)} placeholder="Idade" />

                <button type="submit">Cadastrar</button>
            </form>


            <div className='user-list'>

                {users.map((user) => (
                    <UserCard key={user._id} user={user} />

                ))}
            </div>

        </div>
    )
}

// Exportando o componente App para ser utilizado em outros arquivos
export default App;