import { useEffect, useState } from 'react';
import Header from '../layout/Header';
import Hero from '../hero/Hero';
import MobileMenu from '../layout/MobileMenu';
import Overlay from '../overlay/Overlay';
import InfoSection from '../layout/InfoSection';
import AboutBookSection from '../layout/AboutBookSection';
import Characters from '../layout/Characters';
import WhereFind from '../layout/WhereFind';
import Atmosphera from '../layout/Atmosphera';
import AboutAuthor from '../layout/AboutAuthor';
import Footer from '../layout/Footer';
import Preloader from '../preloader/Preloader';

const App = () => {
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleToggleMenu = () => {
    setMenuIsOpen((prev) => !prev);
  };

useEffect(() => {
  const handleLoad = () => {
    setIsLoading(false);
  };

  if (document.readyState === 'complete') {
    handleLoad();
    return;
  }

  window.addEventListener('load', handleLoad);

  return () => {
    window.removeEventListener('load', handleLoad);
  };
}, []);

  return (
    <>
      {isLoading && <Preloader></Preloader>}

      <div className="pointer-events-none fixed inset-0 z-10 bg-black/70" />
      <MobileMenu isMenuOpen={menuIsOpen} setMenuIsOpen={handleToggleMenu}></MobileMenu>
      <Header toggleMenu={handleToggleMenu} isMenuOpen={menuIsOpen} />
      <Overlay isMenuOpen={menuIsOpen} toggleMenu={handleToggleMenu}></Overlay>

      <main className="relative z-10">
        <Hero />
        <div className="mx-auto mt-4 max-w-7xl rounded-md pt-4 pb-4">
          <InfoSection></InfoSection>
          <AboutBookSection></AboutBookSection>
          <WhereFind></WhereFind>
          <Characters></Characters>
          <Atmosphera></Atmosphera>
          <AboutAuthor></AboutAuthor>
        </div>
      </main>
      <Footer></Footer>
    </>
  );
};

export default App;
