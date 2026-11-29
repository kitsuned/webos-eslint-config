# @kitsuned/eslint-config

Shared ESLint flat configs and Prettier settings for webOS apps, Node.js services, and TypeScript utilities.

```sh
yarn add --dev @kitsuned/eslint-config eslint@10.16.0 typescript@6.0.3 prettier@3.10.1
```

The presets use ESLint's recommended rules, type-checked typescript-eslint rules, and Prettier for formatting. Use Node.js 20.19+, 22.13+, or 24+ as supported by ESLint 10. TypeScript 6.0.3 is the newest release supported by the current typescript-eslint.

Create `eslint.config.mjs` at the project root.

```js
import config from '@kitsuned/eslint-config/app';

export default config;
```

| Preset | Use |
| --- | --- |
| `@kitsuned/eslint-config/app` | Browser apps without React |
| `@kitsuned/eslint-config/service` | webOS Node.js services, with `palmbus` recognized as a core module |
| `@kitsuned/eslint-config/utils` | TypeScript utilities |
| `@kitsuned/eslint-config/react` | React apps with the JSX runtime and Hooks rules |

The presets use `./tsconfig.json` relative to the lint command's working directory for TypeScript files. If you import the base config as `@kitsuned/eslint-config`, set `languageOptions.parserOptions.project` for TypeScript files yourself.

Only the React preset needs the optional React plugins. Add them to a React project and import `@kitsuned/eslint-config/react` in its ESLint config.

```sh
yarn add --dev @eslint-react/eslint-plugin@5.30.7 eslint-plugin-react-hooks@7.1.1
```

To use the shared Prettier settings, add this to the project's `package.json`.

```json
{
  "prettier": "@kitsuned/eslint-config/prettier"
}
```

## Publishing

```sh
yarn install --immutable
yarn npm publish --dry-run
yarn npm login --publish
yarn npm publish
```
