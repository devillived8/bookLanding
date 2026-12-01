const Preloader = () => {
  return (
    <div
      className="fixed inset-0 z-999 flex items-center justify-center bg-black"
      role="status"
      aria-label="Загрузка"
    >
      <span className="size-12 animate-spin rounded-full border-4 border-neutral-800 border-t-red-600" />
    </div>
  );
};

export default Preloader;
