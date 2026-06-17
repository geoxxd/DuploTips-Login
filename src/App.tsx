import { useState } from 'react';
import { Rocket, Crown, Lock } from 'lucide-react';

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [view, setView] = useState<'login' | 'register'>('login');
  const [selectedPlan, setSelectedPlan] = useState('97');

  const togglePwd = () => setShowPassword(!showPassword);
  const toggleConfirmPwd = () => setShowConfirmPassword(!showConfirmPassword);

  return (
    <>
      {/* Background */}
      <div className="blob blob-tl"></div>
      <div className="blob blob-br"></div>
      <div className={`big-circle ${view === 'register' ? 'register-mode' : ''}`}></div>
      
      {/* Scene */}
      <div className="scene">
      
        {/* Icons left */}
        <div className="icon-wrap icon-tl" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
        </div>
        <div className="icon-wrap icon-ml" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
        </div>
        <div className="icon-wrap icon-bl" aria-hidden="true">
          <svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        </div>
      
        {/* Icons right */}
        <div className="icon-wrap icon-tr" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>
        </div>
        <div className="icon-wrap icon-mr" aria-hidden="true">
          <svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <div className="icon-wrap icon-br" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9"/></svg>
        </div>
      
        {/* Branding above card */}
        <div className="branding">
          <img src="/logo.png" alt="DuploTips Logo" className="logo-image" />
          <span className="brand-name">Duplo<span style={{ color: '#00C853' }}>Tips</span></span>
        </div>
      
        {/* Card */}
        <div className="card">
          {view === 'login' ? (
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="field">
                <label>Email</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <input type="email" placeholder="seu@email.com" autoComplete="email" required />
                </div>
              </div>
          
              <div className="field">
                <label>Senha</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input type={showPassword ? "text" : "password"} id="pwd" placeholder="••••••••" autoComplete="current-password" required />
                  <button className="eye-btn" onClick={togglePwd} type="button" aria-label="Mostrar senha">
                    <svg id="eye-icon" viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                </div>
              </div>
          
              <div className="mid-row">
                <label className="checkbox-wrap">
                  <input type="checkbox" />
                  <span>Manter conectado</span>
                </label>
                <a href="#" className="forgot">Esqueci a senha</a>
              </div>
          
              <button className="btn-primary" type="submit">Entrar</button>
          
              <div className="divider"><span>ou</span></div>
          
              <button className="btn-google" type="button">
                <svg className="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continuar com Google
              </button>
          
              <div className="card-footer">
                Não tem uma conta? <a href="#" onClick={(e) => { e.preventDefault(); setView('register'); }}>Crie sua conta</a>
              </div>
            </form>
          ) : (
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="field">
                <label>Email</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <input type="email" placeholder="seu@email.com" autoComplete="email" required />
                </div>
              </div>

              <div className="field">
                <label>Número</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <input type="tel" placeholder="(00) 00000-0000" autoComplete="tel" required />
                </div>
              </div>

              <div className="field">
                <label>Plano Requerido</label>
                <div className="plan-options">
                  <label className="plan-option disabled-plan">
                    <input 
                      type="radio" 
                      name="plan" 
                      value="soon_1"
                      disabled
                    />
                    <div className="plan-content">
                      <Lock size={18} className="plan-icon" />
                      <p className="plan-name">EM BREVE</p>
                      <p className="plan-price">R$ ???</p>
                    </div>
                  </label>
                  <label className={`plan-option ${selectedPlan === '97' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="plan" 
                      value="97" 
                      checked={selectedPlan === '97'}
                      onChange={(e) => setSelectedPlan(e.target.value)} 
                      required
                    />
                    <div className="plan-content border-glow">
                      <Crown size={22} className="plan-icon" />
                      <p className="plan-name highlight">Plano Fundador</p>
                      <p className="plan-price highlight">R$ 97</p>
                    </div>
                  </label>
                  <label className="plan-option disabled-plan">
                    <input 
                      type="radio" 
                      name="plan" 
                      value="soon_2" 
                      disabled
                    />
                    <div className="plan-content">
                      <Lock size={18} className="plan-icon" />
                      <p className="plan-name">EM BREVE</p>
                      <p className="plan-price">R$ ???</p>
                    </div>
                  </label>
                </div>
              </div>
          
              <div className="field">
                <label>Senha</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input type={showPassword ? "text" : "password"} id="pwd" placeholder="••••••••" autoComplete="new-password" required />
                  <button className="eye-btn" onClick={togglePwd} type="button" aria-label="Mostrar senha">
                    <svg id="eye-icon" viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="field">
                <label>Confirmar Senha</label>
                <div className="input-wrap">
                  <svg viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  <input type={showConfirmPassword ? "text" : "password"} id="confirm-pwd" placeholder="••••••••" autoComplete="new-password" required />
                  <button className="eye-btn" onClick={toggleConfirmPwd} type="button" aria-label="Mostrar senha">
                    <svg id="eye-icon-confirm" viewBox="0 0 24 24" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                </div>
              </div>
          
              <button className="btn-primary" type="submit" style={{ marginTop: '20px' }}>Criar Conta</button>
          
              <div className="divider"><span>ou</span></div>
          
              <button className="btn-google" type="button">
                <svg className="google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continuar com Google
              </button>
          
              <div className="card-footer">
                Já tem uma conta? <a href="#" onClick={(e) => { e.preventDefault(); setView('login'); }}>Entrar</a>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

