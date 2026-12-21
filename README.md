# Speedrunner for Expo

Speedrunner is an Expo / React Native template that automates the obvious parts of a new React Native app.

# Usage

Create a new Expo app called `myAwesomeApp` with the Expo CLI, using `expo-template-speedrunner` as the template:

```shell
npx create-expo-app myAwesomeApp --template expo-template-speedrunner
cd myAwesomeApp

npm install expo@latest
npx expo install --fix

npm run setup
npx expo start
```

`npm run setup` asks for a color preset, a visual style, and a font, writes them to `app/config/`, then removes the unused presets and itself. To skip the prompts, pass all three options:

```shell
npm run setup -- --color teal --style pill --font nunito
```

| Colors | Styles |
|---|---|
| `orange` (default), `blue`, `teal`, `purple` | `rounded` (default): 4px corners<br>`sharp`: square corners, 2px borders, heavy headings<br>`pill`: 24px corners, lighter headings |

![All color and style presets](docs/screenshots/themes.png)

**Fonts:** `system` (default), `inter`, `nunito`, `space-grotesk`, `lora`. Picking a Google Font installs only that font's `@expo-google-fonts` package and loads just the weights your style uses, behind the splash screen. Each text style gets the face nearest its weight (Space Grotesk and Lora top out at 700).

![All font and style presets](docs/screenshots/fonts.png)

After setup, customize colors in `app/config/theme.json` (an [Eva color palette](https://colors.eva.design)) and style in `app/config/mapping.json` (UI Kitten [custom mapping](https://akveo.github.io/react-native-ui-kitten/docs/design-system/customize-mapping) tokens such as `border-radius`, `border-width`, and the font face for each text style). Font files to load are listed in `app/config/fonts.js`.

# What's included

1. Expo SDK 58 with React Native 0.88 and React 19.
2. UI Kitten components with Eva icons, plus color, style, and font presets chosen at setup.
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
