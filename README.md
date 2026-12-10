# Acorn Design System (free components)

React components and design tokens, documented in Storybook.

Status: first version with Button, Segmented control, Status tag and Count badge. No licence has been granted yet, so all rights are reserved.

## Run the Storybook

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run storybook
```

It opens at http://localhost:6006.

## Use the components in an app

Build the package and pack it into one file:

```bash
npm install
npm run build
npm pack
```

Install that file in your app with `npm install ./acorn-ui-0.1.0.tgz`, then:

```tsx
import { Button, SegmentedControl, StatusTag, CountBadge } from 'acorn-ui';
import 'acorn-ui/styles.css';
import 'acorn-ui/fonts.css'; // optional: loads Inter

<Button treatment="lesson">Learn more</Button>
```

## Where things are

| To change | Open |
| --- | --- |
| Name, company, email, portfolio link | `src/docs/profile.ts` |
| Colours, spacing, type | `tokens/acorn.tokens.json`, then run `npm run tokens` |
| Components | `src/components` |
| Introduction and other pages | `src/docs` |

## Publish on GitHub Pages

1. Make the repository public.
2. In Settings > Pages, set Source to "GitHub Actions".
3. In Actions > Storybook, choose "Run workflow".

After that, every push to `main` updates the site.

## Keep paid work out of this project

Everything published from here can be downloaded by visitors. Paid components live in a separate private repository. Only images of them belong here.
