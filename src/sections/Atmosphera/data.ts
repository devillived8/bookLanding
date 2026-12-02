import type {IReelItem} from '../../components/slider/ReelsSlider'

export const tracks = [
  { id: 1, src: '/tracks/samoypravlenit.mp3', title: 'трек 1' },
  { id: 2, src: '/tracks/plana-net.mp3', title: 'трек 2' },
];

export const reels: IReelItem[] = [
  {
    id: 'reel-1',
    src: 'https://vk.ru/clip_ext.php?oid=438748581&id=456241227',
    title: 'Видеоклип вконтакте',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad architecto, optio sint eos nesciunt illo hic quo illum recusandae possimus.',
  },
  {
    id: 'reel-2',
    src: 'https://vk.ru/clip_ext.php?oid=438748581&id=456241201',
    title: 'Видеоклип вконтакте',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt tenetur earum esse obcaecati tempore totam quia accusantium quis, maxime ea.',
  },
];