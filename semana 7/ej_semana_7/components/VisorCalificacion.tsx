import { StyleSheet, View } from 'react-native';
import { IconButton, Surface, Text } from 'react-native-paper';
import type { Calificacion } from '../model/model';

type Props = {
  calificacion: Calificacion;
  onPressSubirNota: () => void;
  onPressBajarNota: () => void;
  onPressBorrarAsignatura: () => void;
};

export default function VisorCalificacion({
  calificacion, onPressSubirNota, onPressBajarNota, onPressBorrarAsignatura,
}: Props) {
  return (
    <Surface style={styles.fila} elevation={1}>
      <IconButton icon="delete" size={24} iconColor="gray" onPress={onPressBorrarAsignatura} accessibilityLabel={`Borrar ${calificacion.asignatura}`} style={styles.borrar} />
      <Text variant="titleMedium" style={styles.nombre}>{calificacion.asignatura}</Text>
      <View style={styles.controles}>
        <IconButton icon="minus" size={24} iconColor="white" containerColor="#D32F2F" onPress={onPressBajarNota} accessibilityLabel={`Bajar nota de ${calificacion.asignatura}`} style={styles.boton} />
        <Text variant="headlineMedium" style={styles.nota}>{calificacion.nota}</Text>
        <IconButton icon="plus" size={24} iconColor="white" containerColor="#2E7D32" onPress={onPressSubirNota} accessibilityLabel={`Subir nota de ${calificacion.asignatura}`} style={styles.boton} />
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E9EEF3', marginVertical: 6, borderRadius: 8, paddingVertical: 4, paddingHorizontal: 2 },
  borrar: { margin: 0 },
  nombre: { flex: 1, flexShrink: 1 },
  controles: { flexDirection: 'row', alignItems: 'center' },
  boton: { margin: 2 },
  nota: { fontSize: 25, fontWeight: 'bold', minWidth: 30, textAlign: 'center' },
});
