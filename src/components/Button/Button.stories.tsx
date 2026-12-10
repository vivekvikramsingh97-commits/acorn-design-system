import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import type { ButtonTreatment } from './Button';

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
);
const treatments: ButtonTreatment[] = ['primary', 'lesson', 'highlight', 'text'];
const row = { display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' } as const;

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Starts an action.

**Use when:** Primary moves a task forward, such as Next in a transfer. Lesson is the compact action inside a card. Highlight is for playful actions, such as Randomise. Text cancels or goes back.

**Avoid:** two Primary buttons in the same decision.

**Accessibility:** it is a native \`<button>\`. The compact Lesson button is 32px high, so leave space around it on touch screens.`,
      },
    },
  },
  argTypes: {
    treatment: { control: 'select', options: treatments },
    disabled: { control: 'boolean', description: 'Turns the button off.' },
    children: { control: 'text', description: 'The label.' },
    trailingIcon: { control: false },
    type: { table: { disable: true } },
  },
  args: { children: 'Next', treatment: 'primary', fullWidth: false, loading: false, disabled: false },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Treatments: Story = {
  render: () => (
    <div style={row}>
      <Button trailingIcon={<ArrowRight />}>Next</Button>
      <Button treatment="lesson">Learn More</Button>
      <Button treatment="highlight">Randomise</Button>
      <Button treatment="text">Cancel</Button>
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => <div style={{ width: 370 }}><Button fullWidth trailingIcon={<ArrowRight />}>Next</Button></div>,
};

export const Loading: Story = {
  render: () => <div style={row}><Button loading>Sending</Button><Button treatment="lesson" loading>Opening</Button></div>,
};

export const Disabled: Story = {
  render: () => <div style={row}>{treatments.map((t) => <Button key={t} treatment={t} disabled>Button</Button>)}</div>,
};
