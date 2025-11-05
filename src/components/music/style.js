import React from 'react';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    margin: 10,
    padding: 10,
    elevation: 5,
  },
  textContainer: {
    justifyContent: 'center',
      width: 98+'%',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffffff',
  },
  artista: {
    fontSize: 14,
    color: '#797bffff',
  },
  duracao: {
    fontSize: 12,
    color: '#ffffffff',
    marginTop: 5,
    marginBottom: 7,
  },
});

export default styles;