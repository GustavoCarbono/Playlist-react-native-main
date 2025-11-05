import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { musicas } from '../../dados/bd.js';
import Music from '../../components/music/index.js';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Página Inicial</Text>
      <FlatList
        data={musicas}
        renderItem={({ item }) =>  <Music 
                                      titulo={item.titulo} 
                                      artista={item.artista}
                                      genero={item.genero}
                                      ano={item.ano}
                                      duracao={item.duracao}
                                      navigation={navigation}
                                    />}
      />

      {console.log(personagens)}
  </View>
  );
}