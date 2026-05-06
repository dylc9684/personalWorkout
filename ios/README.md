# iOS native project

The Objective-C app delegate, launch screen, and Podfile are staged here for a
bare React Native app.

Generate or refresh the Xcode project with the React Native CLI template before
the first iOS build, then keep these app files:

```sh
npx react-native init PersonalWorkoutApp --version 0.76.5 --skip-install
```

After dependencies are installed:

```sh
cd ios
bundle exec pod install
```
