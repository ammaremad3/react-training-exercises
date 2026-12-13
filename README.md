# Hojoozat React Exercises

Twelve beginner exercises using React, TypeScript, and Vite.

## Run locally

From the React project folder:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The app opens with Exercise 2.

## Topic files

All seven topic files are in `src/exercises`.

| File | Exercises |
| --- | --- |
| `IntroductionAndJSX.tsx` | 1. Introduction, 2. JSX |
| `ComponentsAndProps.tsx` | 3. Components, 4. Product Cards, 5. Button and Card |
| `StateAndEventHandling.tsx` | 6. Counter, 7. Task List |
| `ConditionalRenderingAndLists.tsx` | 8. Product List, 9. Product Search |
| `Forms.tsx` | 10. Registration Form |
| `ReactHooks.tsx` | 11. Timer |
| `ComponentCommunicationAndStyling.tsx` | 12. Shopping Cart |

## Switch exercises manually

1. Open the topic file. The last exercise in each topic starts active.
2. To switch within the topic, wrap the active exercise's code in `/*` and `*/`. Remove those two markers from the exercise you want to run. Keep the exercise heading outside the block and include imports inside the block. Leave any shared product data at the bottom of `ConditionalRenderingAndLists.tsx` as it is.
3. To switch topics, change the import and the JSX tag in `src/App.tsx`. For example, import `StateAndEventHandling` from `./exercises/StateAndEventHandling` and render `<StateAndEventHandling />`. Each active exercise is the topic file's default export, so the same import works when you switch exercises within that topic.
4. Save the files and check the browser.

## Checks

```sh
npx tsc -b
npm run build
npm run lint
```

