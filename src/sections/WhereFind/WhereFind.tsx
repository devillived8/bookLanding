import Section from '../../components/section/Section';
import Title from '../../components/title/Title';
import Text from '../../components/text/Text';
import WbIcon from '../../assets/icons/wb-icon.svg?react';
import OzonIcon from '../../assets/icons/ozon-icon.svg?react';
import LitressIcon from '../../assets/icons/litres-icon.svg?react';
import LitnetIcon from '../../assets/icons/litner-icon.svg?react';
import BookLogo from '../../assets/img/shared/book-logo.webp';
import ImageApp from '../../components/imageApp/ImageApp';

const WhereFind = () => {
  return (
    <Section titleText="Где найти книгу" id="WhereFind" className="flex flex-col items-center">
      <div className="bg-bg-surface border-border-component flex w-full flex-col gap-8 rounded-md border p-6 lg:flex-row lg:items-start lg:gap-10">
        <div className="order-2 flex min-w-0 flex-1 flex-col gap-8 self-stretch lg:order-1">
          <Text>
            В частности, убеждённость некоторых оппонентов играет важную роль в формировании как
            самодостаточных, так и внешне зависимых концептуальных решений. А ещё стремящиеся
            вытеснить традиционное производство, нанотехнологии могут быть своевременно
            верифицированы! Безусловно, дальнейшее развитие различных форм деятельности предполагает
            независимые способы реализации укрепления моральных ценностей.
          </Text>

          <div className="mt-auto flex flex-col justify-center gap-6 sm:flex-row">
            <div className="p-4">
              <Title level={3} className="mb-4 text-center">
                В электронном варианте
              </Title>
              <div className="flex justify-center gap-10">
                <div className="flex items-center gap-6">
                  <a href="#">
                    <LitressIcon className="h-10 w-14" />
                  </a>
                  <a href="#">
                    <LitnetIcon className="h-10 w-14" />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4">
              <Title level={3} className="mb-4 text-center">
                В печатном варианте
              </Title>
              <div className="flex justify-center gap-10">
                <div className="flex items-center gap-6">
                  <a href="#">
                    <WbIcon className="h-10 w-14" />
                  </a>
                  <a href="#">
                    <OzonIcon className="h-10 w-14" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-border-component order-1 flex flex-col justify-center rounded-md border p-4 lg:order-2 lg:w-[40%] lg:shrink-0">
          <div className="flex w-full items-center justify-center">
            <ImageApp
              src={BookLogo}
              alt="Картинка книги"
              loading="lazy"
              className="h-auto w-full max-w-150 object-contain"
            ></ImageApp>
          </div>
          <Text>
            В частности, убеждённость некоторых оппонентов играет важную роль в формировании как
            самодостаточных, так и внешне зависимых концептуальных решений.
          </Text>
        </div>
      </div>
    </Section>
  );
};

export default WhereFind;
