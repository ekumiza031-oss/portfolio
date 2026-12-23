# Портфолио Миры Мальцевой

Сайт на Astro, код в GitHub (`ekumiza031-oss/portfolio`, ветка `main`), публикуется на Vercel: https://miramaltceva.vercel.app. Общение с владелицей сайта — на русском.

## Админка и контент

Тексты и фото сайта правятся через админку Sveltia CMS: https://miramaltceva.vercel.app/admin. Админка сохраняет правки коммитами прямо в `main` на GitHub, после чего Vercel пересобирает сайт (~1 мин).

**Где лежит контент:**

| Файл | Что в нём |
|---|---|
| `src/data/about.json` | Страница «Обо мне» |
| `src/data/home.json` | Главная: карточки кейсов, карусель «Концепты и шоты» |
| `src/data/spm.json` | Кейс SPM (он же — тексты презентации `/talks/spm`) |
| `src/data/netledger.json` | Кейс NetLedger |
| `public/admin/config.yml` | Описание полей админки |
| `public/img/` | Картинки; сюда же админка загружает новые |

`src/data/*.ts` — тонкие обёртки над JSON с прежними экспортами (их используют страницы и презентация). Помощники для текстов — `src/lib/content.ts`.

**Договорённости в JSON** (их понимает и админка):
- в многострочных полях абзацы разделяются пустой строкой (`paragraphs()`);
- в заголовках и подписях метрик перенос строки = `<br />` (`lines()`);
- `*слово*` в заголовках принципов на «Обо мне» = цветной акцент (`accents()`).

## Правила работы с сайтом

1. **Перед любой работой — `git pull`.** Владелица правит сайт через админку, и её правки есть только на GitHub. Работа со старой версией ведёт к конфликтам и риску затереть её правки. Если в рабочей копии есть незакоммиченные изменения — сначала разобраться с ними, не затирать.
2. **Тексты и пути к картинкам — только в `src/data/*.json`.** Не писать текст прямо в `.astro`-страницах: иначе его не поправить через админку.
3. **Новое поле или блок на странице → сразу описать его в `public/admin/config.yml`.** Порядок полей в конфиге = порядок блоков на странице. После правки проверить YAML парсером (`yaml` есть в `node_modules`): в записях `{ … }` запятая в `label` ломает разбор — такие тексты брать в кавычки. Ключи верхнего уровня в JSON и в `fields` файла должны совпадать.
4. **Рефакторинг не меняет вид страниц.** Перед переделкой собрать сайт (`npm run build`), сохранить `dist/**/index.html`, после — пересобрать и сравнить разметку. Расхождения допустимы только в порядке CSS-правил и хэшах файлов `/_astro/`.
5. **Отправка на GitHub — только с согласия владелицы.** Изменения, которые не отправлены, в админке не видны. Работать в отдельной ветке, вливать в `main` после проверки.
6. **Факты в текстах (метрики, сроки, роли) — из `H:\Claude\Career\profile\`.** Ничего не выдумывать; при расхождении с профилем — сказать владелице, а не править молча.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
