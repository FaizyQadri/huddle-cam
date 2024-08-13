import {
  StyleSheet,
  Text,
  View,
  NativeModules,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
const ToastServices = NativeModules.VideoRoomModule;
const App = () => {
  return (
    <View style={styles.root}>
      <TouchableOpacity
        onPress={() => ToastServices.createRoom()}
        style={styles.btn}>
        <Text>App</Text>
      </TouchableOpacity>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'White',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btn: {
    backgroundColor: 'green',
    borderRadius: 8,
    padding: 10,
    width: 150,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
