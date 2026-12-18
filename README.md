# Speedrunner for Expo

Speedrunner is an Expo / React Native template that automates the obvious parts of a new React Native app.

# Usage

Create a new Expo app called `myAwesomeApp` with the Expo CLI, using `expo-template-speedrunner` as the template:

```shell
npx create-expo-app myAwesomeApp --template expo-template-speedrunner
cd myAwesomeApp

npm install expo@latest
npx expo install --fix

npx expo start
```

# What's included

1. Expo SDK 58 with React Native 0.88 and React 19.
2. UI Kitten components with Eva icons and a custom color theme (`app/config/theme.json`).
3. React Navigation with bottom tabs, using a UI Kitten tab bar.
4. Sample Home and Profile screens.
5. A starter splash screen, app icon, and adaptive icon.
6. ESLint with neostandard plus React, React Hooks, and React Native plugins (`npm run lint`).
7. Starter application structure (`app/config`, `app/navigation`, `app/screens`) with `app/` and `config/` import aliases.

# Roadmap

1. A login page with Google/Apple/Facebook or SMS login.
2. Jest for testing.
3. CI configuration with test, lint, and audit steps.
4. A demo video showing a new app launching and running.
