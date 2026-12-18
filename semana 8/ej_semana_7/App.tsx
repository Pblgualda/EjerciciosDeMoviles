import { useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ConsultadorNombre from './components/ConsultadorNombre';
import VisorPais from './components/VisorPais';
import type { Paises } from './model/Pais';
import { obtenerProbabilidades } from './service/NombresService';

function PantallaConsulta() {
  const [paises, setPaises] = useState<Paises>([]);
  const [cargando, setCargando] = useState(false);

  async function accionConsultarNombre(nombre: string) {
    if (cargando) return;
    console.log('Nombre consultado:', nombre);
    setCargando(true);
    try {
      const resultado = await obtenerProbabilidades(nombre);
      console.log('Países y probabilidades:', resultado);
      setPaises(resultado);
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : 'No se pudo completar la consulta';
      Alert.alert('Error de consulta', mensaje);
    } finally {
      setCargando(false);
    }
  }

  return (
    <SafeAreaView style={styles.pantalla}>
      <ConsultadorNombre onConsultar={accionConsultarNombre} bloqueado={cargando} />
      {cargando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : (
        <FlatList
          style={styles.lista}
          data={paises}
          keyExtractor={(pais) => pais.id}
          renderItem={({ item }) => <VisorPais pais={item} />}
          ListEmptyComponent={
            <View style={styles.centro}>
              <Text style={styles.vacio}>No se encontraron resultados</Text>
            </View>
          }
          contentContainerStyle={styles.contenidoLista}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PantallaConsulta />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#F3F4F6' },
  lista: { flex: 1 },
  contenidoLista: { flexGrow: 1 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  vacio: { color: '#555555', fontSize: 14 },
});
