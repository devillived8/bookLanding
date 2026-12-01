import Title from '../title/Title';

export const Footer = () => {
  return (
    <footer
      className="border-border-main bg-bg-secondary relative z-10 mt-4 border p-4"
      id="Contacts"
    >
      <address className="not-italic">
        <Title level={3}>Для сотрудничества писать:</Title>
        <ul>
          <li>
            <a href="mailto:catty.spenns@gmail.com" className='leading-tight underline'>catty.spenns@gmail.com</a>
          </li>
          <li>
            <a href="https://t.me/catty_spenns" target="_blank" className='leading-tight underline'>
              Telegram
            </a>
          </li>
          <li>
            <a href="" target="_blank" className='leading-tight underline'>Max</a>
          </li>
          <li>
            <a href="https://t.me/devillived8" target="_blank" className='leading-tight underline'>
              Разработчик сайта
            </a>
          </li>
        </ul>
      </address>
    </footer>
  );
};

export default Footer;