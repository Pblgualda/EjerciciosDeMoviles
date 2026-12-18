import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

type BotonProps = { texto: string; onPress: () => void };

export default function Boton({ texto, onPress }: BotonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.boton, pressed && styles.botonPulsado]}
    >
      <Text style={styles.textoBoton}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: { width: '100%', backgroundColor: '#007AFF', paddingVertical: 14, borderRadius: 10 },
  botonPulsado: { backgroundColor: '#005BBB' },
  textoBoton: { color: '#FFFFFF', fontSize: 18, fontWeight: '600', textAlign: 'center' },
});
