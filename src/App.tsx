import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HomePage } from '@/pages/HomePage'
import { CatalogPage } from '@/pages/CatalogPage'
import { ProductDetailPage } from '@/pages/ProductDetailPage'
import { AdminPage } from '@/pages/AdminPage'

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-svh bg-background">
        <Routes>
          {/* Admin route - no footer */}
          <Route
            path="/admin"
            element={
              <>
                <Navbar />
                <AdminPage />
              </>
            }
          />
          {/* Public routes */}
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/catalogo" element={<CatalogPage />} />
                  <Route path="/producto/:slug" element={<ProductDetailPage />} />
                </Routes>
                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
