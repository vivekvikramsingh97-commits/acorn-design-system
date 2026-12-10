import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusTag } from './StatusTag';

const meta = {
  title: 'Components/Status tag',
  component: StatusTag,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A short word that explains the state of a bill, job or item.

**Use when:** something is paid, active, overdue, selected or new.

**Avoid:** actions (use a button) and long text.

**Accessibility:** never rely on colour alone. The word carries the meaning.`,
      },
    },
  },
  argTypes: {
    tone: { control: 'select', options: ['positive', 'negative', 'info', 'reward', 'selected'] },
    children: { control: 'text', description: 'The word to show.' },
  },
  args: { children: 'Active', tone: 'positive' },
} satisfies Meta<typeof StatusTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <StatusTag>Active</StatusTag>
      <StatusTag tone="negative">Overdue</StatusTag>
      <StatusTag tone="info">Year 5</StatusTag>
      <StatusTag tone="reward">House points</StatusTag>
      <StatusTag tone="selected">Selected</StatusTag>
    </div>
  ),
};
