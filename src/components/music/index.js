
import React from 'react';
import { View, Text, Button} from 'react-native';
import styles from './style.js';

export default function Music({ titulo, artista, genero, ano, duracao, navigation }) {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.artista}>{artista}</Text>
        <Text style={styles.duracao}>{duracao}</Text>
        <Button
          title="Play"
          onPress={() => navigation.navigate('Details',{ titulo: titulo, artista: artista, genero: genero, ano: ano, duracao: duracao })}
        />

      </View>
    </View>
  );
};

