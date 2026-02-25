import Link from "next/link";

export default function HomePage(){
  return(
    <main>
      <ul>
          <li><Link href="/login">Login</Link></li>
          <li><Link href="/productos">Productos</Link></li>
      </ul>
      <h1>Mi nueva página</h1>
      <p>Fronted funciona</p>
    </main>
  )
}
