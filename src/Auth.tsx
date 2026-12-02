import { useState, type FormEvent } from 'react'
import './Auth.css'

type AuthProps = {
  onBack: () => void
  onLogin: () => void
}

type RegisteredUser = {
  name: string
  email: string
  password: string
}

function Auth({ onBack, onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()

    const registeredUsers: RegisteredUser[] = JSON.parse(
      localStorage.getItem('registeredUsers') || '[]'
    )

    if (isLogin) {
      const user = registeredUsers.find(
        (registeredUser) =>
          registeredUser.email === normalizedEmail &&
          registeredUser.password === password
      )

      if (!user) {
        alert('E-posta adresi veya şifre hatalı. Önce kayıt olmalısınız.')
        return
      }

      localStorage.setItem('currentUser', JSON.stringify(user))
      onLogin()
      return
    }

    const emailAlreadyExists = registeredUsers.some(
      (registeredUser) => registeredUser.email === normalizedEmail
    )

    if (emailAlreadyExists) {
      alert('Bu e-posta adresiyle daha önce kayıt olunmuş.')
      return
    }

    const newUser: RegisteredUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
    }

    registeredUsers.push(newUser)

    localStorage.setItem(
      'registeredUsers',
      JSON.stringify(registeredUsers)
    )

    alert('Kayıt başarılı! Şimdi giriş yapabilirsiniz.')

    setIsLogin(true)
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className="auth-page">
      <button className="auth-back" onClick={onBack}>
        ← Ana Sayfaya Dön
      </button>

      <div className="auth-container">
        <div className="auth-brand">
          <div className="auth-logo">P</div>
          <h2>
            Price<span>Wise</span>
          </h2>
          <p>Akıllı alışverişin yeni adresi.</p>
        </div>

        <div className="auth-card">
          <div className="auth-tabs">
            <button
              className={isLogin ? 'selected' : ''}
              onClick={() => setIsLogin(true)}
              type="button"
            >
              Giriş Yap
            </button>

            <button
              className={!isLogin ? 'selected' : ''}
              onClick={() => setIsLogin(false)}
              type="button"
            >
              Kayıt Ol
            </button>
          </div>

          <h1>{isLogin ? 'Tekrar Hoş Geldin!' : 'Hesap Oluştur'}</h1>

          <p className="auth-subtitle">
            {isLogin
              ? 'Hesabına giriş yaparak devam et.'
              : 'PriceWise dünyasına katıl.'}
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="auth-field">
                <label>Ad Soyad</label>
                <input
                  type="text"
                  placeholder="Adınız ve soyadınız"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label>E-posta Adresi</label>
              <input
                type="email"
                placeholder="ornek@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Şifre</label>
              <input
                type="password"
                placeholder="Şifrenizi girin"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <button className="auth-submit" type="submit">
              {isLogin ? 'Giriş Yap' : 'Hesap Oluştur'}
            </button>
          </form>

          <div className="auth-switch">
            {isLogin ? 'Henüz hesabın yok mu?' : 'Zaten hesabın var mı?'}

            <button
              onClick={() => setIsLogin(!isLogin)}
              type="button"
            >
              {isLogin ? 'Kayıt Ol' : 'Giriş Yap'}
            </button>
          </div>
        </div>

        <p className="auth-footer">
          © 2026 PriceWise. Tüm hakları saklıdır.
        </p>
      </div>
    </div>
  )
}

export default Auth