import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type Props = {
  onConsultar: (nombre: string) => void;
  bloqueado: boolean;
};

export default function ConsultadorNombre({ onConsultar, bloqueado }: Props) {
  const [nombre, setNombre] = useState('');

  return (
    <View style={styles.contenedor}>
      <TextInput
        style={[styles.entrada, bloqueado && styles.bloqueado]}
        placeholder="Escribe un nombre"
        placeholderTextColor="#6B7280"
        value={nombre}
        onChangeText={setNombre}
        readOnly={bloqueado}
        editable={!bloqueado}
        onSubmitEditing={() => { if (!bloqueado) onConsultar(nombre); }}
        returnKeyType="search"
        accessibilityLabel="Nombre a consultar"
      />
      <Pressable
        accessibilityRole="button"
        disabled={bloqueado}
        onPress={() => onConsultar(nombre)}
        style={({ pressed }) => [
          styles.boton,
          pressed && styles.pulsado,
          bloqueado && styles.bloqueado,
        ]}
      >
        <Text style={styles.textoBoton}>Consultar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { padding: 20, flexDirection: 'row', gap: 20, alignItems: 'center' },
  entrada: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    fontSize: 16,
    color: '#111827',
  },
  boton: { backgroundColor: '#2563EB', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 8 },
  pulsado: { backgroundColor: '#1E40AF', opacity: 0.5 },
  bloqueado: { opacity: 0.4 },
  textoBoton: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
