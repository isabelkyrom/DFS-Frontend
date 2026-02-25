'use client'
import { useState } from "react";

export default function NuevoProductPage() {
    const [ nombre, setNombre ] = useState('');
    const [ precio, setPrecio ] = useState(0);
    const [ msg, setMsg ] = useState('');

    const crear = async (ev) => {
        ev.preventDefault();
        const token = localStorage.getItem('token');

        try {
            const API = process.env.NEXT_PUBLIC_API_URL;
            const res = await fetch(`${API}/productos`, {
                method: 'POST', 
                headers: {
                    'Content-Type': 'application/json'
                }, 
                body: JSON.stringify({
                    nombre, 
                    precio: Number(precio)
                })
            })
        
            const data = await res.json().catch(() => ({}));

            if ( !res.ok ) {
                setMsg(data.error || 'Error al crear producto')
                return;
            }

            setMsg('Producto creado correctamente');
            setNombre('');
            setPrecio('');

        } catch (error) {
            console.log(error)
        }
    }

    return(
        <main className="flex flex-col p-5">
           <h1>Nuevo Producto</h1>

           <form onSubmit={ crear } className="flex flex-col">
                <div>
                    <input 
                    placeholder="Nombre" 
                    value={ nombre }
                    onChange={( e ) => setNombre( e.target.value )}
                    className="border-2"
                    >
                    </input>
                </div>
                
                <div>
                    <input 
                    placeholder="Precio" 
                    value={ precio }
                    onChange={( e ) => setPrecio( e.target.value )}
                    className="border-2"
                    >
                    </input>
                </div>
                
                <button type="submit" className="cursor-pointer">Crear</button>
           </form>
            { msg && <p>{ msg }</p> }

        </main>
    );
}