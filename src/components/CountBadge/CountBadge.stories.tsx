import type { Meta, StoryObj } from '@storybook/react-vite';
import { CountBadge } from './CountBadge';

const meta = {
  title: 'Components/Count badge',
  component: CountBadge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Shows how many things are waiting.

**Use when:** there are new notifications or items in the cart.

**Avoid:** showing progress or status (use a Status tag).

**Accessibility:** \`label\` is read aloud after the number, so people hear "3 new notifications". Nothing is shown at zero.`,
      },
    },
  },
  args: { count: 1, label: 'new notifications', max: 9 },
} satisfies Meta<typeof CountBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const LargeNumber: Story = { args: { count: 24 } };
