import React from 'react';
import { View, Text, Button } from 'react-native';

export default function DetailsScreen({route, navigation }) {
  let {titulo, genero, ano, duracao} = route.params
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{titulo}</Text>
      <Text>{genero}</Text>
      <Text>{ano}</Text>
      <Text>{duracao}</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}