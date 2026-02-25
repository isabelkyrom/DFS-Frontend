//import { getProductos } from '../utils/api/getProductos';

import Link from "next/link";

async function getProductos() {
    const API = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${API}/productos`)
    if( !res.ok ) {
        throw new Error( 'Error al cargar productos' )
    }
    
    return res.json()
}

export default async function ProductoPage() {
    
    const productos = await getProductos();
    console.log(productos);
    return(
        <main className="p-4">
            <h1 className="text-2xl font-bold">
                Productos
            </h1>
            
            {productos.lenght === 0 && <p>No hay productos</p>}

            Total de productos: {productos.lenght}

            <ul className="list-disc">
                {productos.map(( producto ) => (
                    <li key={producto.id} className="flex flex-col m-4 bg-pink-900 p-3 rounded-lg">
                        {producto.id}-. {producto.nombre}
                        <span className="text-sm text-gray-400 mt-3 mb-3">
                        ${producto.precio}
                        </span>
                        <Link className="hover:text-black" href={`/productos/${producto.id}`}> Ver detalles</Link>
                    </li>
                ))}
            </ul>

        </main>
    );
}