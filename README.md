# Управление Странами (Country Management)

Одностраничное Angular-приложение для выполнения CRUD-операций над сущностью «Страна».

## 📁 Структура проекта
```bash
rezniki-country-manage/
├── README.md
├── angular.json
├── db.json
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.spec.json
├── .editorconfig
└── src/
├── index.html
├── main.ts
├── styles.scss
└── app/
├── app.config.ts
├── app.html
├── app.routes.ts
├── app.scss
├── app.spec.ts
├── app.ts
├── countries/
│ ├── countries-list/
│ └── country-form/
├── models/
│ └── country.model.ts
└── services/
└── country.service.ts
```

## 🚀 Установка и запуск

### Предварительные требования
- Node.js ≥ 18.x
- npm ≥ 9.x

### 1. Установка зависимостей
```bash
npm install
```

### 2. Запуск json-server (для эмуляции REST API)
```bash
npx json-server --watch db.json --port 3000
```
Сервер будет доступен по адресу: http://localhost:3000/countries

### 3. Запуск Angular-приложения
```bash
npm start
```
Приложение откроется автоматически по адресу: http://localhost:4200

## ✅ Реализованные требования
                                               
1. Angular приложение - cоздан проект на Angular с standalone-компонентами;                          
2. Роутинг - настроен через `app.routes.ts`;                                       
3. Компонент списка стран - `countries-list.component` — отображает все страны;                          
4. Форма создания/редактирования- `country-form.component` — единая форма для создания и редактирования;                
5. Сервис для REST API - `CountryService` инкапсулирует HTTP-запросы к `json-server`;                      
6. Создание страны - форма с полем "Название", обязательное;                               
7. Просмотр списка - отображение всех стран из `db.json`;                                   
8. Редактирование - переход по маршруту `/countries/:id/edit`;                             
9. Удаление с подтверждением - используется `confirm()` перед удалением;                               
10. Валидация - обязательное поле + ограничение ≤ 255 символов;                             
11. UI/UX - использованы компоненты Angular Material (`MatCard`, `MatButton`, `MatInput` и др.);  
12. REST API через json-server - все CRUD-эндпоинты работают: `GET`, `POST`, `PUT`, `DELETE`;                     
13. Хранение данных - данные сохраняются в `db.json`.                                   


## 📊 Критерии оценки

1. Полнота выполнения задания
- Все функциональные и технические требования реализованы.
- Поддержка полного цикла CRUD без ошибок.
- Корректная работа с несогласованными типами id (все id приведены к строковому типу для совместимости с json-server).

2. Чистота и структурированность кода
- Проект организован по feature-based структуре (countries/, services/, models/).
- Использованы Angular best practices: standalone components, инъекция зависимостей, реактивные формы.
- Отсутствие дублирования логики.
- Читаемые имена переменных и методов.
- Код соответствует стилю Angular (ESLint + .editorconfig).

3. Соответствие требованиям
- Использован Angular (не React/Vue).
- Роутинг настроен корректно.
- Валидация реализована на уровне формы.
- UI построен с помощью Angular Material.
- REST API эмулирован через json-server, данные хранятся в db.json.

4. Корректная работа CRUD-операций
- ✅ Create: новая страна добавляется с уникальным строковым id.
- ✅ Read: список отображается сразу после загрузки и обновляется после изменений.
- ✅ Update: редактирование работает для всех стран (включая изначально существовавшие).
- ✅ Delete: удаление требует подтверждения и обновляет список.

## 💡 Примечания
- Все id в приложении и в db.json используют строковый тип для обеспечения стабильной работы с json-server (начиная с версии 1.0.0-beta).
- Приложение не требует внешних зависимостей, кроме указанных в package.json.

### Скриншоты
<img width="1889" height="934" alt="country-1" src="https://github.com/user-attachments/assets/9509e2cc-9690-4f05-878b-224c35fad78b" />
<img width="1893" height="923" alt="country-2" src="https://github.com/user-attachments/assets/f73174f5-bad3-4c00-970c-3c7c5728ca8c" />
