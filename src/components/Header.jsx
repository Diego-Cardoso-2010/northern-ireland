import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { sections, sectionIds, scrollToSection } from '../data/sections.js';
import { useActiveSection } from '../hooks/useScrollState.js';

export default function Header({ scrolled, progress, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 960 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
      <div
        className="progress"
        role="progressbar"
        aria-label="Progresso de leitura da página"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="header-inner container">
        <a href="#inicio" className="brand" onClick={(e) => go(e, 'inicio')} aria-label="Northern Ireland — início">
          <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M32 8l20 11.5v25L32 56 12 44.5v-25z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M32 8v48M12 19.5l40 25M52 19.5l-40 25" stroke="currentColor" strokeWidth="1.5" opacity=".55" />
          </svg>
          <span>Northern&nbsp;Ireland</span>
        </a>

        <nav id="menu-principal" className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navegação principal">
          <ul>
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => go(e, s.id)}
                  className={active === s.id ? 'is-active' : ''}
                  aria-current={active === s.id ? 'true' : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
          </button>
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
