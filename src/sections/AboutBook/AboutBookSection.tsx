import Section from '../../components/section/Section';
import AboutBookItems from './AboutBookItems';
import { listItems, aboutBookItems } from './data';
import Title from '../../components/title/Title';
import Text from '../../components/text/Text';

const AboutBookSection = () => {
  return (
    <Section titleText="О книге" id="AboutBook" className="flex flex-col items-center">
      <div className="flex w-full flex-col justify-center gap-8 self-start">
        {aboutBookItems.map((item) => (
          <AboutBookItems
            key={item.id}
            src={item.src}
            alt={item.alt}
            text={item.text}
            direction={item.direction}
          />
        ))}

        <div className="bg-bg-surface border-border-component flex w-full flex-col items-center justify-center rounded-md border p-4 md:p-8">
          <Title level={3} className="mb-4 text-center md:mb-8">
            Заголовок
          </Title>
          <Text className="mb-4 max-w-200 md:mb-8">
            В частности, убеждённость некоторых оппонентов играет важную роль в формировании как
            самодостаточных, так и внешне зависимых концептуальных решений. А ещё стремящиеся
            вытеснить традиционное производство, нанотехнологии могут быть своевременно
            верифицированы! Безусловно, дальнейшее развитие различных форм
          </Text>
          <ul className="flex flex-col items-center gap-8 rounded-md p-4 md:p-8">
            {listItems.map((item) => (
              <li key={item.id} className="flex items-center justify-center gap-4">
                <img
                  src={item.icon}
                  alt={item.alt}
                  loading="lazy"
                  className="neon-border h-20 w-20 shrink-0 object-contain"
                />
                <Text className="max-w-120">{item.text}</Text>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default AboutBookSection;
