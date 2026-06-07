# Vinly

Cross-platform mobile app for managing a vinyl record collection. Built with Expo and React Native, backed by Supabase for authentication and PostgreSQL storage.

## Features

- **Authentication** — Email/password sign-up and login via Supabase Auth
- **User profiles** — Two-step registration (credentials, then profile details) stored in a `users` table with row-level security
- **Collection** — Tabbed collection view (my collection / add item); UI scaffolding in place
- **Internationalization** — English and Portuguese, with device locale detection
- **Planned** — Discogs API integration for catalog search and metadata (`DISCOGS_PERSONAL_TOKEN`)

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | [Expo SDK 54](https://docs.expo.dev/), [React Native 0.81](https://reactnative.dev/), [Expo Router 6](https://docs.expo.dev/router/introduction/) |
| Language | TypeScript (strict) |
| Backend | [Supabase](https://supabase.com/) (Auth + Postgres) |
| ORM / migrations | [Drizzle ORM](https://orm.drizzle.team/) + Drizzle Kit |
| Forms & validation | React Hook Form + Zod |
| UI | Custom components, React Navigation (bottom + material top tabs), Reanimated |
| i18n | i18next + react-i18next + expo-localization |

The app runs with React Native's **New Architecture** and the **React Compiler** enabled (`app.json`).

## Prerequisites

- [Node.js 22](https://nodejs.org/) (see `.nvmrc`)
- npm
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (via `npx expo`)
- A [Supabase](https://supabase.com/) project
- For native builds: Xcode (iOS) and/or Android Studio (Android)

## Getting started

### 1. Clone and install

```bash
git clone <repository-url>
cd vinly_native
npm install
```

### 2. Environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase project URL (safe to expose in the client) |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous/public key |
| `DATABASE_URL` | Postgres connection string (used by Drizzle Kit for migrations) |
| `DB_PASSWORD` | Database password (if referenced by your local tooling) |
| `DISCOGS_PERSONAL_TOKEN` | Discogs API personal access token (optional, not yet used in app code) |

Never commit `.env` or real credentials to version control.

### 3. Database setup

Generate and apply migrations against your Supabase Postgres instance:

```bash
npm run db:generate   # after changing db/schema.ts
npm run db:migrate
```

Apply row-level security policies so users can only access their own profile row:

```bash
# Run the SQL in db/rls/users_rls.sql against your Supabase database
# (Supabase Dashboard → SQL Editor, or psql)
```

The `users` table expects `id` to match `auth.uid()` from Supabase Auth. Registration inserts a row with the authenticated user's UUID.

### 4. Run the app

```bash
npm start
```

Then press `i` for the iOS simulator, `a` for Android, or scan the QR code with Expo Go.

Platform-specific native builds:

```bash
npm run ios
npm run android
```

## Project structure

```
app/                  # Expo Router file-based routes
  (auth)/             # Login and registration screens
  (tabs)/             # Main tab navigator (home, explore, collection, profile)
components/           # Shared UI (Button, Input, Typography, Logo, …)
slices/               # Feature modules (Login, Register, Profile)
modules/              # App-level modules (Navigation, AuthRequired)
contexts/             # React context providers (Auth)
hooks/                # Shared hooks (useAuth)
lib/                  # External service clients (Supabase)
db/                   # Drizzle schema and RLS SQL
drizzle/              # Generated SQL migrations
i18n/                 # Translation files (en, pt)
constants/            # App-wide constants (colors, …)
assets/               # Fonts, images, logos
```

Path alias `@/*` maps to the project root (see `tsconfig.json`).

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run ios` | Run on iOS simulator / device |
| `npm run android` | Run on Android emulator / device |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Drizzle migrations from schema changes |
| `npm run db:migrate` | Apply pending migrations |

## Authentication flow

1. **Register** — User creates a Supabase Auth account (email + password), then completes a profile form (first name, last name, username).
2. **Login** — Email/password sign-in; session persisted via Supabase client with local storage.
3. **Protected routes** — Collection and profile tabs redirect unauthenticated users to login.

Auth state is provided globally through `AuthProvider` (`contexts/Auth`).

## Development notes

- **Linting** — ESLint with `eslint-config-expo`
- **Fonts** — Agrandir and Neue Haas Unica Pro families in `assets/fonts/`
- **Toasts** — `sonner-native` for success/error feedback
- **Collection layout** — Nested material top tabs under the collection bottom tab

## License

Private — not for public distribution.
