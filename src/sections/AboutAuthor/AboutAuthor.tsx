import Section from '../../components/section/Section';
import author from '../../assets/img/author/author.jpg';
import ImageApp from '../../components/imageApp/ImageApp';
import Text from '../../components/text/Text';
import { socialLinks } from './data';

const AboutAuthor = () => {
  return (
    <Section
      titleText="Об авторе"
      id="AboutAuthor"
      className="flex flex-col items-center justify-center"
    >
      <div className="border-border-component bg-bg-surface flex w-full flex-wrap items-center justify-center rounded-md border">
        <div className="bg-bg-surface order-2 flex min-w-0 flex-col p-4 md:p-8">
          <div className="pb-10">
            <Text className="max-w-140">
              Значимость этих проблем настолько очевидна, что семантический разбор внешних
              противодействий однозначно фиксирует необходимость распределения внутренних резервов и
              ресурсов. Картельные сговоры не допускают ситуации, при которой представители
              современных социальных резервов будут объективно рассмотрены соответствующими
              инстанциями. Повседневная практика показывает, что социально-экономическое развитие
              обеспечивает широкому кругу (специалистов) участие в формировании модели развития.
            </Text>
          </div>
          <div className="self-end">
            <ul className="flex justify-center gap-2">
              {socialLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-visible"
                  >
                    <item.icon
                      className="hover:text-accent-red h-10 w-14 transition-colors delay-100 duration-300"
                      title={item.label}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="dark-neon-border order-1 w-60 min-w-0 shrink overflow-hidden rounded-full p-4 sm:min-w-80 md:p-8">
          <ImageApp
            src={author}
            height="420"
            width="280"
            alt="Фото автора"
            className="rounded-full"
          ></ImageApp>
        </div>
      </div>
    </Section>
  );
};

export default AboutAuthor;
