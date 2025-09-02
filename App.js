import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';

export default function App() {

  const mostrarMsg = () => {
    alert('Botão pressionado!');
  };

  return (
    <View style={styles.container}>
      <FontAwesome name="rocket" size={30} color="#900" />
      <Feather name="cpu" size={30} color="#009" />

      <TouchableOpacity style={styles.btn} onPress={mostrarMsg}>
      <Feather name="meh" size={30} color="#fff" />
        <Text style={styles.btnTexto}>Pressione aqui.</Text>
      </TouchableOpacity>

      <Text>Open up App.js to start working on your app!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 10,
    margin: 20,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: '#118',
    borderBottomEndRadius: 25,
    borderTopStartRadius: 15,
  },
  btnTexto: {
    color: '#fff',
    fontSize: 20,
    marginLeft: 10,
    fontweight: 'bold',
  }

});
