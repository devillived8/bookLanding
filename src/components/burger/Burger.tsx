interface IBurgerProps {
  toggleMenu: () => void;
  isMenuOpen: boolean;
}

const Burger = ({ toggleMenu, isMenuOpen }: IBurgerProps) => {
  return (
    <button
      onClick={toggleMenu}
      className="relative min-h-6 min-w-10 cursor-pointer md:hidden"
      aria-label={isMenuOpen === false ? 'Открыть меню' : 'Закрыть меню'}
      aria-expanded={isMenuOpen}
      aria-controls="mobile-menu"
      type="button"
    >
      <span
        className={`bg-accent-red absolute left-0 h-0.5 w-full transition-all duration-300 ${
          isMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
        }`}
        aria-hidden
      />

      <span
        className={`bg-accent-red absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden
      />

      <span
        className={`bg-accent-red absolute left-0 h-0.5 w-full transition-all duration-300 ${
          isMenuOpen ? 'bottom-1/2 translate-y-1/2 -rotate-45' : 'bottom-0'
        }`}
        aria-hidden
      />
    </button>
  );
};

export default Burger;
