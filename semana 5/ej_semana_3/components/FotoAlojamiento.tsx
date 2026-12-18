import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

type FotoAlojamientoProps = { foto: ImageSourcePropType };

export default function FotoAlojamiento({ foto }: FotoAlojamientoProps) {
  return (
    <View style={styles.celda}>
      <Image source={foto} style={styles.imagen} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  celda: { width: '50%', padding: 5 },
  imagen: { width: '100%', aspectRatio: 1 },
});
