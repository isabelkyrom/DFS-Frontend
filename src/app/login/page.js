'use client';
import { useState } from 'react';

export default function LoginPage(){
    
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ msg, setMsg ] = useState('');

    const login = async (ev) => {
        ev.preventDefault();

        const API = process.env.NEXT_PUBLIC_API_URL;
        const res = await fetch(`${API}/users/login`, {
            method: 'POST',
            headers: {
                'Constent-type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        })

        const data = await res.json();

        if( !res.ok ) {
            setMsg(data.error || 'Error');
            return;
        }

        localStorage.setItem('token', data.token);
        setMsg('Login correcto')

    }
    
    return(
        <main className="p-4">
            <h1>Login - Second page</h1>
            
            <form onSubmit={login}>
                <input value={email} placeholder='Email' onChange={e => setEmail(e.target.value)}></input>
                <input value={password} placeholder='Contraseña' onChange={e => setPassword(e.target.value)}></input>
                <button type='submit' className='border cursor-pointer'>Entrar</button>
            </form>

            {msg && <p className='text-white'>{ msg }</p>}
        </main>
    )
}