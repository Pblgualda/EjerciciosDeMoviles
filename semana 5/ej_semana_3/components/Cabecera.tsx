import React from 'react';
import { Image, StyleSheet } from 'react-native';
import type { ColorSchemeName } from 'react-native';

const IMAGENES = {
  light: require('../assets/granada_light.jpg'),
  dark: require('../assets/granada_dark.jpg'),
};

type CabeceraProps = { tema: ColorSchemeName };

export default function Cabecera({ tema }: CabeceraProps) {
  const imagen = tema === 'dark' ? IMAGENES.dark : IMAGENES.light;
  return <Image source={imagen} style={styles.imagen} resizeMode="cover" />;
}

const styles = StyleSheet.create({
  imagen: { width: '100%', height: 250 },
});
