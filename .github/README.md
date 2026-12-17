# .github

| Путь | Назначение |
|---|---|
| `workflows/ci.yml` | CI на каждом PR и push в `main`: проверка документации; сюда добавляются сборка и тесты проекта |
| `workflows/init-template.yml` | Однократная настройка проекта из шаблона (ручной запуск в Actions) |
| `pull_request_template.md` | Шаблон PR с цепочкой сценарий → use case → test case |
| `ISSUE_TEMPLATE/task.yml` | Карточка задачи |
| `ISSUE_TEMPLATE/bug.yml` | Сообщение о дефекте |
| `ISSUE_TEMPLATE/config.yml` | Без пустых issue; ссылки на уязвимости, доступность и поддержку |
| `CODEOWNERS` | Обязательные ревьюеры |
| `dependabot.yml` | Еженедельное обновление GitHub Actions (добавить экосистему проекта) |

Файлы сообщества в корне репозитория: README, AGENTS (и CLAUDE.md со ссылкой на него), CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, SUPPORT, ACCESSIBILITY, CHANGELOG, LICENSE (AGPL-3.0). GitHub показывает их на вкладках репозитория и при создании issue.

После настройки шаблона `workflows/init-template.yml` и `scripts/init-template.mjs` можно удалить.
