import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Attractions, { AttractionModalContent } from './components/Attractions.jsx';
import History from './components/History.jsx';
import Curiosities, { CuriosityModalContent } from './components/Curiosities.jsx';
import Culture from './components/Culture.jsx';
import Gallery from './components/Gallery.jsx';
import Comparison from './components/Comparison.jsx';
import Footer from './components/Footer.jsx';
import Modal from './components/Modal.jsx';
import Icon from './components/Icon.jsx';
import { useReveal } from './hooks/useReveal.js';
import { useScrollState } from './hooks/useScrollState.js';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('ni-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) {
    /* armazenamento indisponível */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [modal, setModal] = useState(null); // { type: 'attraction' | 'curiosity', item }
  const { progress, scrolled, showTop, y } = useScrollState();

  useReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ni-theme', theme);
    } catch (e) {
      /* ignora */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  const closeModal = useCallback(() => setModal(null), []);
  const openAttraction = useCallback((item) => setModal({ type: 'attraction', item }), []);
  const openCuriosity = useCallback((item) => setModal({ type: 'curiosity', item }), []);

  const backToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      <a className="skip-link" href="#conheca">
        Pular para o conteúdo
      </a>
      <Header scrolled={scrolled} progress={progress} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero scrollY={y} />
        <About />
        <Attractions onOpen={openAttraction} />
        <History />
        <Curiosities onOpen={openCuriosity} />
        <Culture />
        <Gallery />
        <Comparison />
      </main>

      <Footer />

      <button
        type="button"
        className={`to-top ${showTop ? 'is-visible' : ''}`}
        onClick={backToTop}
        aria-label="Voltar ao topo"
        tabIndex={showTop ? 0 : -1}
      >
        <Icon name="arrowUp" size={22} />
      </button>

      <Modal open={modal !== null} onClose={closeModal} labelledBy="modal-title">
        {modal?.type === 'attraction' && <AttractionModalContent item={modal.item} />}
        {modal?.type === 'curiosity' && <CuriosityModalContent item={modal.item} />}
      </Modal>
    </>
  );
}
