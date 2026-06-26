import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="pp-shell" id="top">

      <Navbar />

      <main className="pp-main">
        <Outlet />
      </main>

      <Footer />

    </div>
  )
}

export default Layout