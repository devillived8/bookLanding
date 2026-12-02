import bannerBg from '../../assets/img/hero/banner-img.webp';
import grungeMask from '../../assets/img/hero/grunge-mask-alpha.webp';
import Button from '../../components/button/Button';
import Title from '../../components/title/Title';
import Text from '../../components/text/Text';
import Section from '../../components/section/Section';
import ImageApp from '../../components/imageApp/ImageApp';

const Hero = () => {
  return (
    <Section className="border-border-section relative m-0! flex min-h-100 flex-col overflow-hidden border-b p-4 md:min-h-125 md:p-8 lg:p-12">
      <div className="absolute inset-0 h-full w-full">
        <ImageApp
          src={bannerBg}
          alt="Тень цербера"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          width="100%"
          height="100%"
          fit="cover"
          position="right top"
        ></ImageApp>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex flex-1 flex-col items-start justify-center">
        <Title
          level={1}
          style={{
            WebkitMaskImage: `url(${grungeMask})`,
            maskImage: `url(${grungeMask})`,
            WebkitMaskSize: '100% 100%',
            maskSize: '100% 100%',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
          }}
        >
          ТЕНЬ ЦЕРБЕРА
        </Title>

        <p className="text-text-muted text-lg tracking-widest uppercase md:text-xl">
          Триллер-детектив
        </p>
        <div className="flex flex-col gap-4 md:gap-8">
          <Text className="mt-4 max-w-xs md:max-w-md md:text-lg">
            В частности, убеждённость некоторых оппонентов играет важную роль. В частности,
            убеждённость некоторых оппонентов играет важную роль. В частности, убеждённость
            некоторых оппонентов играет важную роль.
          </Text>
          <Button className="self-start" variant="link" href="#WhereFind">
            Где читать
          </Button>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
