import Link from "next/link";

async function  getProductoPorID(id) {
    const API = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${API}/productos`)
    if ( !res.ok ){
        throw new Error( 'Error al obtener producto' )
    }
    
    return res.json();
}

export default async function ProductoPage({ params }) {
    const parametros = await params;
    const id = parametros.id;

    const producto = await getProductoPorID(id);

    return(
        <main className="m-5 bg-rose-900 p-5">
            <h1 className="font-bold">{producto.nombre}</h1>
            <p>${producto.precio}</p>

            <p>stock: {producto.stock}</p>
            <p>Descripción: {producto.descripccion}</p>
        </main>
    )
}