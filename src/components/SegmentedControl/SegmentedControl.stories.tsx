import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl } from './SegmentedControl';

const accounts = [{ value: 'banking', label: 'Banking' }, { value: 'savings', label: 'Savings' }];
const closet = [{ value: 'customize', label: 'Customize' }, { value: 'purchased', label: 'Purchased' }];

const meta = {
  title: 'Components/Segmented control',
  component: SegmentedControl,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 370, maxWidth: '100%' }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `Switches between views of the same thing.

**Use when:** there are two to four short options, such as Banking and Savings.

**Avoid:** moving to another page, or choosing more than one option.

**Accessibility:** give it a \`label\`. People can move between options with the arrow keys.`,
      },
    },
  },
  argTypes: { shape: { control: 'inline-radio', options: ['pill', 'card'] }, onChange: { table: { disable: true } }, value: { control: false }, defaultValue: { control: false } },
  args: { label: 'Account type', options: accounts, shape: 'pill' },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {};
export const Card: Story = { args: { label: 'Closet', options: closet, shape: 'card' } };
export const ThreeOptions: Story = {
  args: { label: 'Job status', options: [{ value: 'open', label: 'Open' }, { value: 'active', label: 'Active' }, { value: 'done', label: 'Completed' }] },
};
