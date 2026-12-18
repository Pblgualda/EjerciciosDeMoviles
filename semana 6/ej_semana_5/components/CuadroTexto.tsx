import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Icono = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

type CuadroTextoProps = {
  icono: Icono;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

export default function CuadroTexto({ icono, placeholder, value, onChangeText }: CuadroTextoProps) {
  return (
    <View style={styles.contenedorCuadroTexto}>
      <MaterialCommunityIcons name={icono} size={24} color="#1F2937" />
      <TextInput
        style={styles.interiorCuadroTexto}
        placeholder={placeholder}
        placeholderTextColor="#64748B"
        accessibilityLabel={placeholder}
        keyboardType="decimal-pad"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorCuadroTexto: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  interiorCuadroTexto: { flex: 1, fontSize: 16, color: '#1F2937', marginLeft: 16 },
});
