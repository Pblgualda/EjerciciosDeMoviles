import { Image, StyleSheet, Text, View } from 'react-native';
import type { Pais } from '../model/Pais';

type Props = { pais: Pais };

export default function VisorPais({ pais }: Props) {
  return (
    <View style={styles.contenedor}>
      <Image
        source={{ uri: `https://flagsapi.com/${encodeURIComponent(pais.id)}/flat/64.png` }}
        style={styles.bandera}
        resizeMode="contain"
        accessibilityLabel={`Bandera de ${pais.nombre || pais.id}`}
      />
      <View>
        <Text style={styles.nombre}>{pais.nombre || pais.id}</Text>
        <Text style={styles.probabilidad}>{(pais.probabilidad * 100).toFixed(0)}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 20,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  bandera: {
    width: 44,
    height: 44,
    backgroundColor: '#EEEEEE',
    borderRadius: 4,
    marginRight: 12,
  },
  nombre: { fontSize: 16, fontWeight: '700', color: '#333333' },
  probabilidad: { fontSize: 14, color: '#555555', marginTop: 2 },
});
