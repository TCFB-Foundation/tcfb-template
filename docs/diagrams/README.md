# Диаграммы

Диаграммы хранятся как текст (Mermaid в Markdown), чтобы GitHub их показывал, а изменения были видны в diff. Один файл на диаграмму, имя по ID.

| ID | Тип | Где используется |
|---|---|---|
| UCD-{{PREFIX}}-01 | Use case diagram | RAD 3.4.2 |
| _(CD-, SD-, SCD-, AD-, DD-…)_ | | |

Пример файла `UCD-{{PREFIX}}-01.md`:

````md
# UCD-{{PREFIX}}-01 · Use case

```mermaid
flowchart LR
  user([Пользователь]) --> uc1((UC-{{PREFIX}}-01))
```
````
