# Сайт Николая Бандурченко

[Открыть сайт](https://aurin2012.github.io/bandurchenko/)

GitHub Pages публикует готовые файлы из корня ветки main. На главной странице доступны запись на консультацию, статья о терапии, три соцсети, две книги и видеокурс. Оплата открывается в виджете ЮMoney внутри аннотации.

- В index.html хранятся тексты постов, ссылки, описания и цены изданий, данные виджетов и текст статьи. Базовая разметка главной работает без JavaScript.
- В therapy.html и annotations.html доступны отдельные версии статьи и аннотаций. При изменении текстов синхронизируйте их с index.html. В offer.html находится публичная оферта.
- В assets/glass.css и assets/reading.css находятся стили главной и внутренних страниц. Шрифты, иллюстрации и базовые стили компонентов загружаются из assets.
- Исходный код интерфейса находится в design/app.jsx, компоненты Liquid Glass в design/glass. Для пересборки выполните npm ci и npm run build из каталога design, затем сохраните обновлённый assets/glass.js вместе с исходниками. При изменении CSS или JS обновите параметры версий в index.html.
- Лицензии хранятся в assets/glass-licenses.txt и assets/SOCIAL-ICONS-LICENSE.txt.

Поддерживаются прямые ссылки #socials, #collection, #consultation, #article, #contact, #product-1 … #product-3 и #purchase-1 … #purchase-3. Прежняя версия сайта сохранена в истории Git.
