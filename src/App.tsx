import React from 'react';
import {StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GluestackUIProvider} from '@gluestack-ui/themed';

import {HomeScreen} from './screens/HomeScreen';
import {store} from './store';
import {theme} from './theme';

export default function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <GluestackUIProvider config={theme}>
        <SafeAreaProvider>
          <StatusBar barStyle="dark-content" backgroundColor="#F6F3EE" />
          <HomeScreen />
        </SafeAreaProvider>
      </GluestackUIProvider>
    </Provider>
  );
}
