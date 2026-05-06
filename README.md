# Personal Workout

A bare React Native skeleton for a personal workout app. It uses gluestack UI
for interface primitives, Redux Toolkit for app state, and Lucide React Native
for icons.

## Stack

- React Native 0.76
- TypeScript
- gluestack UI
- Redux Toolkit + React Redux
- Lucide React Native
- Kotlin Android entry point
- Objective-C++ iOS entry point

## App Skeleton

```text
src/
  App.tsx
  components/
    MetricTile.tsx
    WorkoutCard.tsx
  screens/
    HomeScreen.tsx
  store/
    hooks.ts
    index.ts
    workoutSlice.ts
  theme/
    index.ts
```

The first screen includes a workout dashboard, weekly goal progress, selectable
training plan cards, and a Redux action to mark the selected workout complete.

## Getting Started

Install dependencies:

```sh
npm install
```

Start Metro:

```sh
npm start
```

Run Android:

```sh
npm run android
```

For iOS, install pods, then run the app:

```sh
npm run bundle:install
npm run pods
npm run ios
```

## Project Template

Create a new project from this app skeleton with the local template generator:

```sh
npm run create:project -- --name FitTrack --display "Fit Track" --package fit-track --bundle com.example.fittrack --out ../FitTrack
```

The generator renders placeholders for the native app name, display name, npm package name, Android application ID, Android source package path, iOS project, and CocoaPods target names.

After creating a project:

```sh
cd ../FitTrack
npm install
make bundle-install
make pods
make start
```

Template files live in `templates/bare-rn-workout`; the generator lives at `scripts/create-project-from-template.js`.

## Makefile

Common project tasks are wrapped in Make targets:

```sh
make install
make bundle-install
make pods
make start
make ios
make android
make check
```

Run `make help` to list all targets.

## Formatting

Husky runs lint-staged on pre-commit after dependencies are installed. Staged JavaScript, TypeScript, JSON, Markdown, and YAML files are formatted with Prettier, and staged JavaScript/TypeScript files are auto-fixed with ESLint.

```sh
npm run format
npm run format:check
```

## Next Build Steps

- Add navigation for Plan, Log, Progress, and Settings.
- Persist workout logs with AsyncStorage or SQLite.
- Add form screens for exercises, sets, reps, load, RPE, and notes.
- Add tests around workout reducers and completion flows.

## CocoaPods

Use the npm scripts so Bundler, the local gem path, and the Ruby logger workaround
are handled for you:

```sh
npm run bundle:install
npm run pods
```
