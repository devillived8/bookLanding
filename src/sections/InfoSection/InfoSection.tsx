import Button from '../../components/button/Button';
import InfoItem from './InfoItem';
import Section from '../../components/section/Section';
import Slider from '../../components/slider/Slider';
import {sliderItems} from './data';



const InfoSection = () => {
  return (
    <Section titleText="Краткая информация" className="relative z-9 mt-4!">
      <div className="flex w-full flex-col gap-4 lg:flex-row">
        <div className="md:hidden">
          <Slider sliderItems={sliderItems}>
            {(item) => (
              <div className="flex justify-end p-4">
                <Button variant="link" href={item.href}>
                  Узнать подробнее
                </Button>
              </div>
            )}
          </Slider>
        </div>

        {sliderItems.map((item) => (
          <InfoItem
            key={item.id}
            title={item.title}
            text={item.text}
            src={item.img}
            alt={item.alt}
            href={item.href}
            buttonText="Узнать подробнее"
          />
        ))}
      </div>
    </Section>
  );
};

export default InfoSection;
