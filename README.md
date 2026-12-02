# Одностраничный лендинг для книги - "Тень цербера"

## О проекте

Проект создан для презентации книги, знакомства читателей с её атмосферой, персонажами и автором, а также для информации о местах приобретения. Дополнительная цель — продемонстрировать навыки frontend-разработки, работы с современными инструментами и создания адаптивных интерфейсов.

## Стек технологий

### Основной стек

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Swiper](https://img.shields.io/badge/Swiper-6332F6?style=for-the-badge&logo=swiper&logoColor=white)
![React H5 Audio Player](https://img.shields.io/badge/React_H5_Audio_Player-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![React Image Fade](https://img.shields.io/badge/React_Image_Fade-61DAFB?style=for-the-badge&logo=react&logoColor=black)

### Инструменты разработки

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)
![TypeScript ESLint](https://img.shields.io/badge/TypeScript_ESLint-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Prettier Tailwind](https://img.shields.io/badge/Prettier_Tailwind-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)
![SVGR](https://img.shields.io/badge/SVGR-FFB13B?style=for-the-badge&logo=svgr&logoColor=black)

## Технические решения

- Для слайдеров в мобильной версии выбрана библиотека **Swiper** — она лёгкая в использовании и популярная.
- Для аудиоплеера выбрана библиотека с готовым UI, в которой цвета переопределены под стилистику сайта.
- Детальные изображения конвертированы в **WebP** для ускорения загрузки; изображениям ниже первого экрана добавлен атрибут `loading="lazy"`, чтобы при первом посещении сайт не грузил все файлы разом.
- Чтобы изображения при медленном интернете не появлялись прыжком, добавлена библиотека **react-image-and-background-image-fade** — она настраивает эффект после загрузки.
- Многие элементы вынесены в отдельные компоненты (Title, Button и элементы секций) — для удобства и единого источника правды.

## Запуск проекта

```bash
npm install
npm run dev

## Доступные команды
 npm run dev — запуск локального сервера.

 npm run build — проверка типов и сборка проекта.

 npm run preview — просмотр production-сборки.

 npm run lint  — проверка ESLint.

 npm run format  — форматирование файлов.

 npm run format:check  — проверка форматирования.
```

## Скриншот главной страницы
![Скриншот сайта](/public/readme-img/landing-screenshot.png)


## Демо сайта
[Открыть демо лендинга - «Тень Цербера».](https://book-lending-alpha.vercel.app/)

