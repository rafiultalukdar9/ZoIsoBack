import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => { document.title = '404 – Pagina niet gevonden | ZOISO' }, [])
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-5 px-5 py-24 text-center">
      <span className="font-[var(--helvetica-condensed)] text-[120px] font-black leading-none text-[#2EA836] max-sm:text-[80px]">404</span>
      <h1 className="font-[var(--helvetica-condensed)] text-4xl font-black max-sm:text-3xl">DEZE PAGINA BESTAAT NIET</h1>
      <p className="text-xl">De pagina die je zoekt is verplaatst of bestaat niet meer.</p>
      <Link to="/" className="inline-flex items-center gap-2.5 rounded-full bg-[#2EA836] px-6 py-3 text-xl font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#047F3A]">TERUG NAAR HOME</Link>
    </section>
  )
}
