import character1 from '../../assets/img/about-book/about-book-char-1.webp';
import character2 from '../../assets/img/about-book/about-book-char-2.webp';
import phoneIcon from '../../assets/img/list-items/phone-icon.webp';
import manIcon from '../../assets/img/list-items/man-icon.webp';
import pizzaIcon from '../../assets/img/list-items/pizza-icon.webp';
import heartIcon from '../../assets/img/list-items/heart-icon.webp';
import hatIcon from '../../assets/img/list-items/hat-icon.webp';

export const listItems = [
  {
    id: 'phone',
    icon: phoneIcon,
    text: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.',
    alt: 'Иконка телефона',
  },
  {
    id: 'man',
    icon: manIcon,
    text: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.',
    alt: 'Иконка таинственного человека',
  },
  {
    id: 'pizza',
    icon: pizzaIcon,
    text: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.',
    alt: 'Иконка пиццы',
  },
  {
    id: 'heart',
    icon: heartIcon,
    text: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.',
    alt: 'Иконка сердца',
  },
  {
    id: 'hat',
    icon: hatIcon,
    text: 'Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.',
    alt: 'Иконка шляпы',
  },
];

export const aboutBookItems = [
  {
    id: 'first',
    src: character1,
    alt: 'Персонаж Ян',
    text: 'И нет сомнений, что акционеры крупнейших компаний призывают нас к новым свершениям, которые, в свою очередь, должны быть обнародованы. Разнообразный и богатый опыт говорит нам, что консультация с широким активом предоставляет широкие возможности для прогресса профессионального сообщества. Каждый из нас понимает очевидную вещь: курс на социально-ориентированный национальный проект выявляет срочную потребность первоочередных требований.',
    direction: 'toRight',
  },
  {
    id: 'twice',
    src: character2,
    alt: 'Персонаж Ника',
    text: 'И нет сомнений, что акционеры крупнейших компаний призывают нас к новым свершениям, которые, в свою очередь, должны быть обнародованы. Разнообразный и богатый опыт говорит нам, что консультация с широким активом предоставляет широкие возможности для прогресса профессионального сообщества. Каждый из нас понимает очевидную вещь: курс на социально-ориентированный национальный проект выявляет срочную потребность первоочередных требований.',
    direction: 'toLeft',
  },
] as const;