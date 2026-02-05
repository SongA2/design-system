import '@design-system/themes/themes.css'

const THEME_CLASS ={
  light: 'theme-light',
  dark: 'theme-dark',
};

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme;
      const body = document.body;

      body.classList.remove(THEME_CLASS.light, THEME_CLASS.dark);
      body.classList.add(THEME_CLASS[theme])

      return Story();
    },
  ],
};

export default preview;