import React from 'react';
import { useFonts } from 'expo-font';
import { ImageBackground, StyleSheet, Text } from 'react-native';
import type { ColorValue, ImageSourcePropType } from 'react-native';

type ImagenRotuladaProps = {
  foto: ImageSourcePropType;
  texto: string;
  color: ColorValue;
};

export default function ImagenRotulada({ foto, texto, color }: ImagenRotuladaProps) {
  const [fuentesCargadas, error] = useFonts({
    BebasNeue: require('../assets/BebasNeue-Regular.ttf'),
  });

  return (
    <ImageBackground source={foto} style={styles.fondo} resizeMode="cover">
      <Text style={[styles.titulo, { color }, fuentesCargadas && !error ? styles.fuente : undefined]}>
        {texto}
      </Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fondo: {
    width: '100%',
    height: 200,
    marginVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 48,
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 4.65,
    elevation: 6,
  },
  fuente: { fontFamily: 'BebasNeue' },
});
