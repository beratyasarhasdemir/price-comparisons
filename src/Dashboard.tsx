
import { useEffect, useState, type FormEvent } from 'react'
import './Dashboard.css'

type DashboardProps = {
  onLogout: () => void
}

type Product = {
  id: number
  name: string
  category: string
  price: number
  store: string
  image: string
  description: string
}

type PriceAlert = {
  id: number
  productId: number
  productName: string
  targetPrice: number
}

type Order = {
  id: string
  productName: string
  store: string
  price: number
  date: string
  status: 'Hazırlanıyor' | 'Kargoda' | 'Teslim Edildi' | 'İptal Edildi'
}

type UserProfile = {
  fullName: string
  email: string
  phone: string
  emailNotifications: boolean
  priceDropAlerts: boolean
}



const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 17',
    category: 'Telefon',
    price: 64999,
    store: 'Teknosa',
    image: '📱',
    description: 'Apple tarafından geliştirilen yeni nesil akıllı telefon.'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S25',
    category: 'Telefon',
    price: 52999,
    store: 'MediaMarkt',
    image: '📱',
    description: 'Samsung Galaxy serisinin güçlü ve modern akıllı telefonu.'
  },
  {
    id: 3,
    name: 'MacBook Air M4',
    category: 'Bilgisayar',
    price: 49999,
    store: 'Amazon',
    image: '💻',
    description: 'Apple M4 işlemcili, hafif ve taşınabilir dizüstü bilgisayar.'
  },
  {
    id: 4,
    name: 'PlayStation 5',
    category: 'Oyun',
    price: 27999,
    store: 'Hepsiburada',
    image: '🎮',
    description: 'Yeni nesil oyun deneyimi sunan oyun konsolu.'
  },
  {
    id: 5,
    name: 'Samsung Galaxy Tab S10',
    category: 'Elektronik',
    price: 31999,
    store: 'Vatan',
    image: '📲',
    description: 'Günlük kullanım ve eğlence için tasarlanmış tablet.'
  },
  {
    id: 6,
    name: 'MacBook Pro M4',
    category: 'Bilgisayar',
    price: 89999,
    store: 'Teknosa',
    image: '💻',
    description: 'Yüksek performans gerektiren işler için güçlü dizüstü bilgisayar.'
  }
]

function Dashboard({ onLogout }: DashboardProps) {
  // Kullanıcı Profili State'i
const [userProfile, setUserProfile] = useState<UserProfile>(() => {
  const saved = localStorage.getItem('userProfile')
  return saved
    ? JSON.parse(saved)
    : {
        fullName: 'Berat Yaşar',
        email: 'berat@pricewise.com',
        phone: '0555 123 45 67',
        emailNotifications: true,
        priceDropAlerts: true
      }
})

const [settingsSaved, setSettingsSaved] = useState(false)

const [orders, setOrders] = useState<Order[]>(() => {
  const saved = localStorage.getItem('userOrders')
  return saved
    ? JSON.parse(saved)
    : [
        {
          id: 'PW-84920',
          productName: 'MacBook Air M4',
          store: 'Amazon',
          price: 49999,
          date: '24 Kasım 2026',
          status: 'Teslim Edildi'
        },
        {
          id: 'PW-91042',
          productName: 'PlayStation 5',
          store: 'Hepsiburada',
          price: 27999,
          date: '30 Kasım 2026',
          status: 'Kargoda'
        }
      ]
})

useEffect(() => {
  localStorage.setItem('userOrders', JSON.stringify(orders))
}, [orders])

  // Siparişler State'i (Başlangıçta 2 örnek sipariş ile gelir)
  const [activePage, setActivePage] = useState('Genel Bakış')
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tümü')
  const [sortOption, setSortOption] = useState('default')

  const [followedProducts, setFollowedProducts] = useState<number[]>(() => {
    return JSON.parse(localStorage.getItem('followedProducts') || '[]')
  })

  const [compareProducts, setCompareProducts] = useState<number[]>(() => {
    return JSON.parse(localStorage.getItem('compareProducts') || '[]')
  })

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  useEffect(() => {
    localStorage.setItem('followedProducts', JSON.stringify(followedProducts))
  }, [followedProducts])

  useEffect(() => {
    localStorage.setItem('compareProducts', JSON.stringify(compareProducts))
  }, [compareProducts])

  const [targetPrice, setTargetPrice] = useState('')
  const [priceAlertCreated, setPriceAlertCreated] = useState(false)
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>([])

  const menuItems = [
    { name: 'Genel Bakış', icon: '⌂' },
    { name: 'Ürün Arama', icon: '⌕' },
    { name: 'Fiyat Karşılaştırma', icon: '⇄' },
    { name: 'Takip Ettiğim Ürünler', icon: '♡' },
    { name: 'Siparişlerim', icon: '▤' },
    { name: 'Hesap Ayarları', icon: '⚙' }
  ]

  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())

  const matchesCategory =
    selectedCategory === 'Tümü' || product.category === selectedCategory

  const matchesFollowed =
    activePage !== 'Takip Ettiğim Ürünler' ||
    followedProducts.includes(product.id)

  return matchesSearch && matchesCategory && matchesFollowed
})

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOption === 'low') return a.price - b.price
  if (sortOption === 'high') return b.price - a.price
  if (sortOption === 'name') return a.name.localeCompare(b.name)
  return 0
})

const toggleFollow = (id: number) => {
  setFollowedProducts((previous) =>
    previous.includes(id)
      ? previous.filter((productId) => productId !== id)
      : [...previous, id]
  )
}

const toggleCompare = (id: number) => {
  setCompareProducts((previous) =>
    previous.includes(id)
      ? previous.filter((productId) => productId !== id)
      : previous.length < 3
        ? [...previous, id]
        : previous
  )
}

  

  const formatPrice = (price: number) =>
    price.toLocaleString('tr-TR') + ' TL'

 const createPriceAlert = () => {
  if (!selectedProduct || !targetPrice || Number(targetPrice) <= 0) {
    return
  }

  const newAlert: PriceAlert = {
    id: Date.now(),
    productId: selectedProduct.id,
    productName: selectedProduct.name,
    targetPrice: Number(targetPrice)
  }

  setPriceAlerts((previous) => [...previous, newAlert])
  setPriceAlertCreated(true)
  setTargetPrice('')
}

const handleCreateOrder = (product: Product) => {
  const newOrder: Order = {
    id: `PW-${Math.floor(10000 + Math.random() * 90000)}`,
    productName: product.name,
    store: product.store,
    price: product.price,
    date: new Date().toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }),
    status: 'Hazırlanıyor'
  }

  setOrders((prev) => [newOrder, ...prev])
  setSelectedProduct(null)
  setActivePage('Siparişlerim')
}

const handleCancelOrder = (orderId: string) => {
  setOrders((prev) =>
    prev.map((order) =>
      order.id === orderId ? { ...order, status: 'İptal Edildi' } : order
    )
  )
}

const handleSaveSettings = (e: FormEvent) => {
  e.preventDefault()
  localStorage.setItem('userProfile', JSON.stringify(userProfile))
  setSettingsSaved(true)
  setTimeout(() => setSettingsSaved(false), 3000)
}

    

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="dashboard-logo">
          <span>P</span>
          Price<span>Wise</span>
        </div>

        <p className="menu-label">MENÜ</p>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={activePage === item.name ? 'active' : ''}
              onClick={() => {
                setActivePage(item.name)
                setSelectedProduct(null)
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button onClick={onLogout}>↪ Çıkış Yap</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>{selectedProduct ? 'Ürün Detayı' : activePage}</h1>
            <p>PriceWise kullanıcı paneline hoş geldin.</p>
          </div>

          <div className="user-profile">
            <div className="user-avatar">K</div>
            <div>
              <strong>Kullanıcı</strong>
              <p>Standart Üye</p>
            </div>
          </div>
        </header>

        {selectedProduct ? (
          <section className="product-detail">
            <button
              className="detail-back-button"
              onClick={() => setSelectedProduct(null)}
            >
              ← Ürünlere Geri Dön
            </button>

            <div className="detail-card">
              <div className="detail-image">
                {selectedProduct.image}
              </div>

              <div className="detail-info">
                <span className="product-category">
                  {selectedProduct.category}
                </span>

                <h2>{selectedProduct.name}</h2>
                <p>{selectedProduct.description}</p>

                <div className="detail-price">
                  {formatPrice(selectedProduct.price)}
                </div>

                <div className="detail-store">
                  <span>Satış Mağazası</span>
                  <strong>{selectedProduct.store}</strong>
                </div>

                <div className="detail-actions">
                  <button onClick={() => toggleFollow(selectedProduct.id)}>
                    {followedProducts.includes(selectedProduct.id)
                      ? '♥ Takipten Çıkar'
                      : '♡ Takip Et'}
                  </button>

                  <button onClick={() => toggleCompare(selectedProduct.id)}>
                    {compareProducts.includes(selectedProduct.id)
                      ? 'Seçimi Kaldır'
                      : '⇄ Karşılaştırmaya Ekle'}
                  </button>
                  <button onClick={() => handleCreateOrder(selectedProduct)}>
  Sipariş Ver
</button>
                </div>
              </div>
            </div>

            <div className="price-history-card">
              <div className="price-history-header">
                <div>
                  <h3>Fiyat Geçmişi</h3>
                  <p>Ürünün geçmiş fiyat değişimlerini incele.</p>
                </div>
                <span>Fiyat Takibi</span>
              </div>

              <div className="price-history-empty">
                <span>↗</span>
                <h4>Henüz fiyat geçmişi verisi yok</h4>
                <p>
                  Fiyat geçmişi bilgileri sisteme eklendiğinde
                  burada görüntülenecek.
                </p>
              </div>
            </div>

            <div className="price-alert-card">
              <div className="price-alert-header">
                <div>
                  <h3>Fiyat Alarmı</h3>
                  <p>Ürün istediğin fiyata düştüğünde haberdar ol.</p>
                </div>
                <span>♧</span>
              </div>

              <div className="price-alert-form">
                <label>Hedef Fiyatın (TL)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="Örn. 45000"
                  value={targetPrice}
                  onChange={(e) => {
                    setTargetPrice(e.target.value)
                    setPriceAlertCreated(false)
                  }}
                />

                <button
                  disabled={!targetPrice || Number(targetPrice) <= 0}
                  onClick={createPriceAlert}
                >
                  Fiyat Alarmı Oluştur
                </button>
              </div>

              {priceAlertCreated && (
                <p className="price-alert-success">
                  ✓ Fiyat alarmı oluşturuldu.
                </p>
              )}
            </div>
          </section>
        ) : (
          <>
            {activePage === 'Genel Bakış' && (
              <>
                <section className="welcome-banner">
                  <div>
                    <span>PRICEWISE PANEL</span>
                    <h2>Alışverişte akıllı kararlar ver.</h2>
                    <p>Ürünleri keşfet, fiyatları karşılaştır ve tasarruf et.</p>
                  </div>
                  <div className="welcome-icon">✦</div>
                </section>

                <section className="dashboard-stats">
                  <div className="stat-card">
                    <span>⌕</span>
                    <p>Toplam Ürün</p>
                    <h2>{products.length}</h2>
                    <small>Listelenen örnek ürün</small>
                  </div>

                  <div className="stat-card">
                    <span>♡</span>
                    <p>Takip Edilen Ürün</p>
                    <h2>{followedProducts.length}</h2>
                    <small>Takip listen</small>
                  </div>

                  <div className="stat-card">
                    <span>⇄</span>
                    <p>Karşılaştırma</p>
                    <h2>{compareProducts.length}</h2>
                    <small>Seçilen ürünler</small>
                  </div>

                  <div className="stat-card">
                    <span>₺</span>
                    <p>Tasarruf</p>
                    <h2>0 TL</h2>
                    <small>Henüz tasarruf verisi yok</small>
                  </div>
                </section>

                <section className="dashboard-content">
                  <div className="content-card">
                    <h3>Hızlı Başlangıç</h3>
                    <div className="empty-state">
                      <span>✦</span>
                      <h3>Ürünleri keşfetmeye başla</h3>
                      <p>İlgilendiğin ürünleri ara ve fiyatlarını incele.</p>
                      <button onClick={() => setActivePage('Ürün Arama')}>
                        Ürün Ara
                      </button>
                    </div>
                  </div>

                  <div className="content-card">
                    <h3>Son İşlemler</h3>
                    <div className="empty-state">
                      <span>▤</span>
                      <p>Henüz işlem geçmişin bulunmuyor.</p>
                    </div>
                  </div>
                </section>
              </>
            )}

            {(activePage === 'Ürün Arama' ||
              activePage === 'Takip Ettiğim Ürünler' ||
              activePage === 'Fiyat Karşılaştırma') && (
              <section className="product-section">
                {activePage === 'Takip Ettiğim Ürünler' && (
                  <div className="tracked-header">
                    <div>
                      <h2>Takip Listem</h2>
                      <p>Fiyatlarını takip ettiğin ürünleri burada görebilirsin.</p>
                    </div>
                    <span>{followedProducts.length} Ürün</span>
                  </div>
                )}

                <div className="product-toolbar">
                  <input
                    type="text"
                    placeholder="Ürün ara..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />

                  <select
                  
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="Tümü">Tüm Kategoriler</option>
                    <option value="Telefon">Telefon</option>
                    <option value="Bilgisayar">Bilgisayar</option>
                    <option value="Oyun">Oyun</option>
                    <option value="Elektronik">Elektronik</option>
                  </select>
                  <select
  value={sortOption}
  onChange={(e) => setSortOption(e.target.value)}
>
  <option value="default">Varsayılan Sıralama</option>
  <option value="low">En Düşük Fiyat</option>
  <option value="high">En Yüksek Fiyat</option>
  <option value="name">Ürün Adına Göre</option>
</select>
                </div>

                {activePage === 'Fiyat Karşılaştırma' && (
                  <p>
                    En fazla 3 ürün seçebilirsin. Seçilen ürün: {compareProducts.length}/3
                  </p>
                )}

                {activePage === 'Fiyat Karşılaştırma' && (
                  <div className="comparison-panel">
                    <div className="comparison-header">
                      <div>
                        <h2>Ürün Karşılaştırması</h2>
                        <p>Seçtiğin ürünlerin fiyatlarını karşılaştır.</p>
                      </div>
                      <span>{compareProducts.length}/3 Ürün</span>
                    </div>

                    {compareProducts.length > 0 ? (
                      <div className="comparison-list">
                        {products
                          .filter((product) => compareProducts.includes(product.id))
                          .sort((a, b) => a.price - b.price)
                          .map((product, index) => (
                            <div className="comparison-item" key={product.id}>
                              <div className="comparison-product-image">
                                {product.image}
                              </div>

                              <div className="comparison-product-info">
                                <strong>{product.name}</strong>
                                <p>{product.category} · {product.store}</p>
                                {index === 0 && (
                                  <span className="cheapest-badge">
                                    En Uygun Fiyat
                                  </span>
                                )}
                              </div>

                              <div className="comparison-product-price">
                                <strong>{formatPrice(product.price)}</strong>
                                <button onClick={() => toggleCompare(product.id)}>
                                  Kaldır
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="empty-state">
                        <span>⇄</span>
                        <h3>Henüz ürün seçmedin</h3>
                        <p>Ürün Arama sayfasından karşılaştırmak istediğin ürünleri ekle.</p>
                        <button onClick={() => setActivePage('Ürün Arama')}>
  Ürünleri Keşfet
</button>
                      </div>
                    )}
                  </div>
                )}

                {(activePage === 'Ürün Arama' ||
                  activePage === 'Takip Ettiğim Ürünler') && (
                  <>
                    <div className="product-grid">
                      {sortedProducts.map((product) => (
                        <article className="product-card" key={product.id}>
                          <div className="product-image">{product.image}</div>

                          <span className="product-category">
                            {product.category}
                          </span>
                          {product.price === Math.min(...products.map((p) => p.price)) && (
  <span className="cheapest-badge">En Uygun</span>
)}

                          <h3>{product.name}</h3>
                          <p className="product-store">{product.store}</p>

                          <strong className="product-price">
                            {formatPrice(product.price)}
                          </strong>

                          <div className="product-actions">
                            <button onClick={() => toggleFollow(product.id)}>
                              {followedProducts.includes(product.id)
                                ? '♥ Takipten Çıkar'
                                : '♡ Takip Et'}
                            </button>

                            <button onClick={() => toggleCompare(product.id)}>
                              {compareProducts.includes(product.id)
                                ? 'Seçimi Kaldır'
                                : 'Karşılaştır'}
                            </button>
                          </div>

                          <button
                            className="detail-open-button"
                            onClick={() => setSelectedProduct(product)}
                          >
                            Detayları Gör →
                          </button>
                        </article>
                      ))}
                    </div>

                    {filteredProducts.length === 0 && (
                      <div className="empty-state">
                        <span>⌕</span>
                        <h3>Ürün bulunamadı</h3>
                        <p>Arama kelimeni veya kategoriyi değiştirebilirsin.</p>
                      </div>
                    )}
                  </>
                )}
              </section>
            )}

            {activePage === 'Siparişlerim' && (
  <section className="content-card">
    <h3>Siparişlerim</h3>

    {orders.length > 0 ? (
      <div>
        {orders.map((order) => (
          <div key={order.id} className="comparison-item">
            <div className="comparison-product-info">
              <strong>{order.productName}</strong>
              <p>Sipariş No: {order.id}</p>
              <p>Mağaza: {order.store}</p>
              <p>Sipariş Tarihi: {order.date}</p>
              <p>Durum: {order.status}</p>
            </div>

            <div className="comparison-product-price">
              <strong>{formatPrice(order.price)}</strong>

              {order.status !== 'İptal Edildi' &&
                order.status !== 'Teslim Edildi' && (
                  <button onClick={() => handleCancelOrder(order.id)}>
                    Siparişi İptal Et
                  </button>
                )}
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="empty-state">
        <span>▤</span>
        <h3>Henüz siparişin bulunmuyor</h3>
        <p>Sipariş verdiğinde burada görüntülenecek.</p>
      </div>
    )}
  </section>
)}

           {activePage === 'Hesap Ayarları' && (
  <section className="content-card">
    <h3>Hesap Ayarları</h3>

    <form
      onSubmit={handleSaveSettings}
      className="settings-form"
    >
      <label htmlFor="fullName">Ad Soyad</label>
      <input
        id="fullName"
        type="text"
        value={userProfile.fullName}
        onChange={(e) =>
          setUserProfile({ ...userProfile, fullName: e.target.value })
        }
        required
      />

      <label htmlFor="email">E-posta</label>
      <input
        id="email"
        type="email"
        value={userProfile.email}
        onChange={(e) =>
          setUserProfile({ ...userProfile, email: e.target.value })
        }
        required
      />

      <label htmlFor="phone">Telefon</label>
      <input
        id="phone"
        type="tel"
        value={userProfile.phone}
        onChange={(e) =>
          setUserProfile({ ...userProfile, phone: e.target.value })
        }
      />

      <label>
        <input
          type="checkbox"
          checked={userProfile.emailNotifications}
          onChange={(e) =>
            setUserProfile({
              ...userProfile,
              emailNotifications: e.target.checked
            })
          }
        />
        E-posta bildirimleri al
      </label>

      <label>
        <input
          type="checkbox"
          checked={userProfile.priceDropAlerts}
          onChange={(e) =>
            setUserProfile({
              ...userProfile,
              priceDropAlerts: e.target.checked
            })
          }
        />
        Fiyat düşüşü bildirimleri al
      </label>

      <button type="submit">Değişiklikleri Kaydet</button>

      {settingsSaved && (
        <p>✓ Ayarlar başarıyla kaydedildi.</p>
      )}
        </form>
  </section>
)}
          </>
        )}
      </main>
    </div>
  )
}

export default Dashboard
