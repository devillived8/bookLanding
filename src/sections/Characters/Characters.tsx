import CharacterCard from './CharacterCard';
import Section from '../../components/section/Section';
import Slider from '../../components/slider/Slider';
import {charactersArr} from './data'


const Characters = () => {
  return (
    <Section titleText="Персонажи" id="Characters">
      <div className="md:hidden">
        <Slider sliderItems={charactersArr} />
      </div>
      <div className="hidden md:grid md:grid-cols-[1fr_1fr_1fr] md:grid-rows-[auto_auto] md:gap-8">
        {charactersArr.map((char) => (
          <CharacterCard
            key={char.id}
            img={char.img}
            text={char.text}
            name={char.title}
            alt={char.alt}
          />
        ))}
      </div>
    </Section>
  );
};

export default Characters;
