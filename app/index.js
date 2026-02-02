import { registerRootComponent } from "expo";

import "expo-random";
import "react-native-get-random-values";
import "react-native-securerandom";
import 'expo-crypto';
import "isomorphic-webcrypto";



import App from "./App";

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
