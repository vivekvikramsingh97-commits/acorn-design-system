import { create } from 'storybook/theming';

export const light = create({
  base: 'light', brandTitle: 'Acorn Design System', brandTarget: '_self',
  fontBase: "'Inter Variable', Inter, system-ui, sans-serif",
  colorPrimary: '#007d3f', colorSecondary: '#007d3f',
  appBg: '#f8fafc', appContentBg: '#ffffff', appBorderColor: '#e5e7eb', appBorderRadius: 10,
  textColor: '#293452', barTextColor: '#64748b', barSelectedColor: '#007d3f',
});
