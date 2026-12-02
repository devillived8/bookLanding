import AudioPlayer from '../../components/audioPlayer/AudioPlayer';
import Section from '../../components/section/Section';
import ReelsSlider, { type IReelItem } from '../../components/slider/ReelsSlider';
import { tracks, reels } from './data';
import Text from '../../components/text/Text';

const ReelCard = ({ item }: { item: IReelItem }) => (
  <div className="bg-bg-surface border-border-component flex h-full flex-col items-center gap-4 rounded-md border p-4">
    <iframe
      className="aspect-363/714 w-full max-w-90.75 rounded-md border-0"
      src={item.src}
      allow="encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;"
      loading="lazy"
      title={item.title ?? 'Видеоклип вконтакте'}
    />
    {item.text && <Text className="text-center">{item.text}</Text>}
  </div>
);

const Atmosphera = () => {
  return (
    <Section titleText="Атмосфера" id="Atmosphera">
      <div className="flex flex-col items-center">
        <div className="mb-4 md:mb-8">
          <Text>
            В частности, убеждённость некоторых оппонентов играет важную роль в формировании как
            самодостаточных, так и внешне зависимых концептуальных решений. А ещё стремящиеся
            вытеснить традиционное производство, нанотехнологии могут быть своевременно
            верифицированы! Безусловно, дальнейшее развитие различных форм деятельности предполагает
            независимые способы реализации укрепления моральных ценностей.
          </Text>
        </div>

        <div className="w-full md:hidden">
          <ReelsSlider items={reels} />
        </div>

        <div className="hidden w-full justify-center gap-15 md:flex md:flex-wrap">
          {reels.map((item) => (
            <div key={item.id} className="max-w-90.75">
              <ReelCard item={item} />
            </div>
          ))}
        </div>

        <div className="bg-bg-surface border-border-component mt-8 flex flex-col gap-4 rounded-md border p-4 md:gap-8">
          <Text>
            В частности, убеждённость некоторых оппонентов играет важную роль в формировании как
            самодостаточных, так и внешне зависимых концептуальных решений. А ещё стремящиеся
            вытеснить традиционное производство, нанотехнологии могут быть своевременно
            верифицированы! Безусловно, дальнейшее развитие различных форм деятельности предполагает
            независимые способы реализации укрепления моральных ценностей.
          </Text>
          <AudioPlayer tracks={tracks} />
        </div>
      </div>
    </Section>
  );
};

export default Atmosphera;
