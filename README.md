<!-- template:start -->
> **Это шаблон репозитория TCFB Foundation.** Блок между метками `template:start` и `template:end` удаляется при настройке.
>
> ## Как начать новый проект из шаблона
>
> 1. На странице шаблона нажмите **Use this template → Create a new repository**. Владелец: `TCFB-Foundation`.
> 2. В новом репозитории откройте **Actions → «Настроить проект из шаблона» → Run workflow** и заполните поля: название проекта, префикс ID (2–3 заглавные буквы, например `TL`), почту для связи, GitHub-логин руководителя проекта.
>    Workflow заменит плейсхолдеры `{{…}}` во всех файлах, удалит этот блок и закоммитит результат в `main`.
>    Без GitHub Actions то же делает команда `node scripts/init-template.mjs --name "…" --prefix TL --email … --pm …` (Node.js 20+).
> 3. В **Settings** нового репозитория:
>    - **General → Features**: включите Issues;
>    - **Code security → Private vulnerability reporting**: Enable (на него ссылаются SECURITY.md и форма issue);
>    - **Rules → Rulesets**: защитите `main` (только PR, зелёная CI, одно одобрение).
> 4. Пишите документацию в порядке **сценарий → use case → test case** ([docs/README.md](docs/README.md)), и только потом код.
> 5. Добавьте стек проекта: зависимости, команды проверок в [CI](.github/workflows/ci.yml), раздел «Запуск и проверки» ниже.
>
> Что входит в шаблон, перечислено в [.github/README.md](.github/README.md).
<!-- template:end -->

# {{PROJECT_NAME}}

{{PROJECT_NAME}}: одно-два предложения о том, что это и для кого. _(Заполнить после утверждения SOW.)_

Документация проекта: [docs/](docs/README.md). Документация первична: код следует за ней.

## Структура

| Путь | Содержимое |
|---|---|
| `docs/` | Документация: SOW, RAD (сценарии и use case), SDD, тесты, решения, трассируемость |
| `.github/` | Шаблоны issue и PR, CI, CODEOWNERS, Dependabot ([описание](.github/README.md)) |
| `scripts/` | Служебные скрипты: проверка документации, настройка из шаблона |

_(Дополнить по мере появления кода. Названия модулей берутся из SDD.)_

## Запуск и проверки

```sh
node scripts/check-docs.mjs   # ссылки в Markdown и незаполненные плейсхолдеры
```

_(Добавить команды сборки, запуска и тестов проекта. Те же команды выполняет CI на каждом PR и на `main`.)_

## Участие

Прочитайте [CONTRIBUTING](CONTRIBUTING.md), [AGENTS](AGENTS.md) и [кодекс поведения](CODE_OF_CONDUCT.md). Изменения записываются в [CHANGELOG](CHANGELOG.md). Барьеры доступности: [ACCESSIBILITY](ACCESSIBILITY.md). Вопросы: [SUPPORT](SUPPORT.md). Уязвимости: [SECURITY](SECURITY.md).

## Лицензия

Copyright © {{YEAR}} TCFB Foundation. Код проекта распространяется по лицензии [GNU Affero General Public License v3.0](LICENSE).

Фотографии, шрифты, библиотеки и другие материалы третьих лиц подчиняются правам и лицензиям их владельцев. Лицензия кода не даёт прав на товарные знаки и материалы третьих лиц.
