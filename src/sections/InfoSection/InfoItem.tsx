import Title from '../../components/title/Title';
import Button from '../../components/button/Button';
import ImageApp from '../../components/imageApp/ImageApp';
import Text from '../../components/text/Text';

interface IInfoItem {
  title: string;
  src: string;
  alt: string;
  text: string;
  buttonText: string;
  href: string;
}

const InfoItem = ({ title, src, alt, text, buttonText, href }: IInfoItem) => {
  return (
    <article className="border-border-component bg-bg-surface hidden flex-1 rounded-md border md:block">
      <Title level={3} className="py-4 text-center">
        {title}
      </Title>
      <div className="flex flex-col items-center gap-4 p-4 pt-0 sm:flex-row sm:items-start">
        <div className="dark-neon-border flex-1 rounded-md">
          <ImageApp
            src={src}
            alt={alt}
            className="w-full max-w-full shrink-0 rounded-md"
          ></ImageApp>
        </div>
        <Text className="min-w-0 flex-1 sm:text-left">{text}</Text>
      </div>
      <div className="flex justify-end p-4">
        <Button variant="link" href={href}>
          {buttonText}
        </Button>
      </div>
    </article>
  );
};

export default InfoItem;
