import {config} from '@gluestack-ui/config';

export const theme = {
  ...config,
  tokens: {
    ...config.tokens,
    colors: {
      ...config.tokens.colors,
      appBackground: '#F6F3EE',
      ink: '#1F2520',
      mutedInk: '#62685F',
      moss: '#506C4A',
      clay: '#B65B3A',
      oat: '#E8DDCF',
      mint: '#DDE8D5',
      steel: '#465764',
      paper: '#FFFCF7',
    },
  },
};
