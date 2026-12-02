import Title from '../../components/title/Title';
import { contactsItems } from './data';

export const Footer = () => {
  return (
    <footer
      className="border-border-main bg-bg-secondary relative z-10 mt-4 border p-4"
      id="Contacts"
    >
      <address className="not-italic">
        <Title level={3}>Для сотрудничества писать:</Title>
        <ul>
          {contactsItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="leading-tight underline">
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </address>
    </footer>
  );
};

export default Footer;
