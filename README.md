# 📚 Exam Manager

Система управління іспитами, розроблена на **Next.js** з використанням **Prisma** та **SQLite**.

## 📋 Про проєкт

Exam Manager - це веб-додаток для управління екзаменаційним розкладом. З його допомогою ви можете:

- ✅ Переглядати список всіх іспитів
- ✅ Додавати нові іспити
- ✅ Редагувати інформацію про іспити
- ✅ Видаляти іспити
- ✅ Шукати іспити за предметом, викладачем або групою

### Інформація про іспит

Кожен іспит містить:
- **Предмет** - назва предмету
- **Викладач** - ПІБ викладача
- **Дата іспиту** - день та час проведення
- **Код групи** - код навчальної групи

---

## 🛠️ Вимоги

Для роботи проєкту вам потрібні:

- **Node.js** версія 18.17 або вище
- **npm** або **yarn** для встановлення залежностей

Перевіріть версію Node.js:
```bash
node --version
```

---

## 🚀 Перший запуск

### Крок 1: Встановлення залежностей

Перейдіть в папку проєкту та встановіть всі необхідні пакети:

```bash
npm install
```

або  

```bash
yarn install
```

### Крок 2: Налаштування Prisma та БД

Створіть БД та застосуйте міграції:

```bash
npm run prisma:generate
npm run prisma:migrate
```

> **Примітка:** Якщо цих команд немає в package.json, використайте:
> ```bash
> npx prisma generate
> npx prisma migrate deploy
> ```

### Крок 3: Запуск у режимі розробки

Запустіть додаток в режимі розробки:

```bash
npm run dev
```

Додаток буде доступний за адресою: **http://localhost:3000**

---

## 📦 Структура проєкту

```
exam-manager/
├── app/                      # Next.js App Router
│   ├── api/                  # API маршрути
│   │   └── exams/           # CRUD операції для іспитів
│   ├── exams/               # Сторінки іспитів
│   │   ├── [id]/            # Де​та​ль іспиту
│   │   │   ├── page.tsx     # Перегляд іспиту
│   │   │   └── edit/        # Редагування іспиту
│   │   └── new/             # Створення нового іспиту
│   ├── layout.tsx           # Головний макет
│   ├── page.tsx             # Головна сторінка
│   └── globals.css          # Глобальні стилі
├── components/              # React компоненти
│   ├── ExamList.tsx         # Список іспитів
│   ├── ExamForm.tsx         # Форма для додавання/редагування
│   └── DeleteExamButton.tsx # Кнопка видалення
├── lib/                     # Утиліти та конфіг
│   └── prisma.ts           # Prisma client
├── prisma/                  # Prisma конфіги
│   ├── schema.prisma       # Схема БД
│   └── migrations/         # Міграції БД
├── generated/              # Згенерований Prisma код
├── public/                 # Статичні файли
├── package.json            # Залежності проєкту
├── tsconfig.json           # TypeScript конфіг
├── next.config.ts          # Next.js конфіг
└── .gitignore              # Файли, що не комітяться
```

---

## 📖 API Маршрути

### GET `/api/exams`
Отримати список всіх іспитів

```bash
curl http://localhost:3000/api/exams
```

### POST `/api/exams`
Створити новий іспит

```bash
curl -X POST http://localhost:3000/api/exams \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Математика",
    "teacher": "Іван Петренко",
    "examDate": "2026-06-15T10:00:00Z",
    "groupCode": "ІП-21"
  }'
```

### GET `/api/exams/[id]`
Отримати інформацію про конкретний іспит

```bash
curl http://localhost:3000/api/exams/1
```

### PUT `/api/exams/[id]`
Оновити інформацію про іспит

```bash
curl -X PUT http://localhost:3000/api/exams/1 \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Математика (оновлено)",
    "teacher": "Іван Петренко",
    "examDate": "2026-06-15T10:00:00Z",
    "groupCode": "ІП-21"
  }'
```

### DELETE `/api/exams/[id]`
Видалити іспит

```bash
curl -X DELETE http://localhost:3000/api/exams/1
```

---

## 💻 Команди розробки

| Команда | Опис |
|---------|------|
| `npm run dev` | Запуск у режимі розробки (з гарячим перезавантаженням) |
| `npm run build` | Збірка для продакшену |
| `npm run start` | Запуск збудованого проєкту |
| `npm run lint` | Перевірка коду лінтером |

---

## 🔧 Додаткові команди Prisma

```bash
# Переглянути БД у Prisma Studio
npx prisma studio

# Запустити міграції
npx prisma migrate deploy

# Створити нову міграцію
npx prisma migrate dev --name назва_міграції

# Перезахілувати Prisma client
npx prisma generate
```

---

## 🎨 Технологічний стек

- **Frontend:** React 19, Next.js 16
- **Backend:** Next.js API Routes
- **БД:** SQLite з Prisma ORM
- **Мова:** TypeScript
- **Стилізація:** Tailwind CSS
- **Валідація коду:** ESLint

---

## 📝 Розробка

При розробці нових функцій:

1. Створіть нову гілку: `git checkout -b feature/назва-функції`
2. Внесіть зміни та тестуйте їх локально
3. Комітьте змін: `git commit -m "Опис змін"`
4. Запушіть гілку: `git push origin feature/назва-функції`
5. Створіть Pull Request

---

## ⚙️ Налаштування БД

Проєкт використовує **SQLite** для простоти розробки. БД файл знаходиться у кореневій папці як `dev.db`.

Для зміни типу БД (наприклад, на PostgreSQL), отримайте `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Потім оновіть `.env.local` змінні оточення.

---

## 🐛 Вирішення проблем

### Проблема: `Prisma client не знайшлося`
**Розв'язання:**
```bash
npx prisma generate
```

### Проблема: Помилка при підключенні до БД
**Розв'язання:**
```bash
npx prisma migrate deploy
npx prisma db push
```

### Проблема: Порт 3000 вже занятий
**Розв'язання:** Запустіть на іншому порті:
```bash
npm run dev -- -p 3001
```

---

## 📧 Підтримка

Для питань та пропозицій створіть Issue у репозиторії.

---

## 📄 Ліцензія

Цей проєкт створений в освітніх цілях.

---

**Успішного використання!**

