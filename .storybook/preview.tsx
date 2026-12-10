import type { Preview } from '@storybook/react-vite';
import '../src/tokens/fonts.css';
import '../src/tokens/tokens.css';
import { light } from './theme';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    controls: { expanded: true },
    docs: { theme: light },
  },
};
export default preview;
