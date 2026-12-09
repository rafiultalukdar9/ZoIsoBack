import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import ScrollTopButton from './ScrollTopButton'

export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return (
    <>
      <Header />
      <main key={pathname} className="animate-[pageIn_.4s_ease-out]">
        <Outlet />
      </main>
      <Footer />
      <ScrollTopButton />
    </>
  )
}
