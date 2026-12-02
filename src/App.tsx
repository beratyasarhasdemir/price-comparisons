
import { useState } from 'react'
import './App.css'
import Auth from './Auth'
import Dashboard from './Dashboard'

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tümü')

  const categories = [
    'Tümü',
    'Elektronik',
    'Telefon',
    'Bilgisayar',
    'Ev & Yaşam',
    'Moda',
    'Oyun'
  ]

  const handleSearch = () => {
    if (search.trim()) {
      alert(`Aradığınız ürün: ${search}`)
    }
  }

  const [showAuth, setShowAuth] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

if (showDashboard) {
  return (
    <Dashboard
      onLogout={() => {
        setShowDashboard(false)
        setShowAuth(true)
      }}
    />
  )
}

if (showAuth) {
  return (
    <Auth
      onBack={() => setShowAuth(false)}
      onLogin={() => {
        setShowAuth(false)
        setShowDashboard(true)
      }}
    />
  )
}

  return (
    <div className="app">

      {/* ÜST MENÜ */}
      <header className="navbar">
        <div className="nav-container">

          <a className="logo" href="#">
            <span className="logo-icon">P</span>
            <span>Price<span className="logo-highlight">Wise</span></span>
          </a>

          <nav className="nav-links">
            <a href="#anasayfa">Ana Sayfa</a>
            <a href="#kategoriler">Kategoriler</a>
            <a href="#hakkimizda">Hakkımızda</a>
          </nav>

          <div className="nav-buttons">
  <button
    className="login-button"
    onClick={() => setShowAuth(true)}
  >
    Giriş Yap
  </button>

  <button
    className="register-button"
    onClick={() => setShowAuth(true)}
  >
    Ücretsiz Kayıt Ol
  </button>
</div>

        </div>
      </header>

      {/* ANA KARŞILAMA ALANI */}
      <main>
        <section className="hero" id="anasayfa">

          <div className="hero-content">

            <div className="hero-badge">
              ✦ Akıllı alışverişin yeni adresi
            </div>

            <h1>
              En iyi ürünü,
              <br />
              <span>en iyi fiyata</span> bul.
            </h1>

            <p className="hero-description">
              Binlerce ürünü karşılaştır, farklı mağazaların
              fiyatlarını incele ve alışverişinde tasarruf et.
            </p>

            {/* ARAMA KUTUSU */}
            <div className="search-box">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Hangi ürünü arıyorsunuz? Örn: iPhone 17"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch()
                }}
              />

              <button onClick={handleSearch}>
                Ürün Ara
              </button>
            </div>

            <div className="popular-searches">
              <span>Popüler:</span>
              <button onClick={() => setSearch('iPhone 17')}>iPhone 17</button>
              <button onClick={() => setSearch('MacBook')}>MacBook</button>
              <button onClick={() => setSearch('PlayStation 5')}>PlayStation 5</button>
            </div>

          </div>

          <div className="hero-decoration">
            <div className="decoration-circle circle-one"></div>
            <div className="decoration-circle circle-two"></div>

            <div className="price-card">
              <span className="price-card-icon">↗</span>
              <div>
                <strong>Akıllı Fiyat Takibi</strong>
                <p>Fiyatları karşılaştır, tasarruf et.</p>
              </div>
            </div>

            <div className="hero-stat">
              <span>✓</span>
              Güvenilir fiyat karşılaştırma
            </div>
          </div>

        </section>

        {/* KATEGORİLER */}
        <section className="categories-section" id="kategoriler">

          <div className="section-heading">
            <div>
              <span className="section-label">KEŞFET</span>
              <h2>Kategorilere Göz At</h2>
              <p>Aradığın ürünü kolayca bul.</p>
            </div>
          </div>

          <div className="category-list">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`category-item ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                <span className="category-icon">
                  {['✦', '⌘', '▣', '▤', '⌂', '◇', '◈'][index]}
                </span>
                {category}
              </button>
            ))}
          </div>

          <p className="category-message">
            Seçilen kategori: <strong>{selectedCategory}</strong>
          </p>

        </section>

        {/* AVANTAJLAR */}
        <section className="advantages" id="hakkimizda">

          <div className="advantage">
            <span>⌕</span>
            <h3>Kolay Arama</h3>
            <p>Aradığın ürünlere hızlıca ulaş.</p>
          </div>

          <div className="advantage">
            <span>⇄</span>
            <h3>Fiyat Karşılaştırma</h3>
            <p>Farklı mağazaların fiyatlarını incele.</p>
          </div>

          <div className="advantage">
            <span>₺</span>
            <h3>Akıllı Tasarruf</h3>
            <p>En uygun fiyatı keşfet.</p>
          </div>

        </section>

      </main>

      {/* ALT BİLGİ */}
      <footer className="footer">
        <div className="logo">
          <span className="logo-icon">P</span>
          <span>Price<span className="logo-highlight">Wise</span></span>
        </div>
        <p>© 2026 PriceWise. Akıllı alışverişin adresi.</p>
      </footer>

    </div>
  )
}

export default App
