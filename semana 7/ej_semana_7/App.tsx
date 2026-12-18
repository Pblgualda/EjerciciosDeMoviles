import { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { FAB, PaperProvider, Text } from 'react-native-paper';
import CuadroTextoRotulado from './components/CuadroTextoRotulado';
import CursoPicker from './components/CursoPicker';
import VisorCalificacion from './components/VisorCalificacion';
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura';
import { CURSOS, type Curso } from './model/model';
import {
  añadirAsignatura, bajarNota, borrarAsignatura, calcularMedia,
  inicializarCalificaciones, resetearNotas, subirNota,
} from './utils/CalificacionUtils';

function PantallaNotas() {
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [curso, setCurso] = useState<Curso>(CURSOS[0]);
  const [calificaciones, setCalificaciones] = useState(() => inicializarCalificaciones(CURSOS[0]));
  const [fabAbierto, setFabAbierto] = useState(false);
  const [alertaVisible, setAlertaVisible] = useState(false);

  useEffect(() => {
    setCalificaciones(inicializarCalificaciones(curso));
  }, [curso]);

  const notaMedia = useMemo(() => calcularMedia(calificaciones), [calificaciones]);

  const accionNuevaAsignatura = () => setAlertaVisible(true);
  const aceptarAsignatura = (nombreAsignatura: string) => {
    setCalificaciones((actuales) => añadirAsignatura(actuales, nombreAsignatura));
    setAlertaVisible(false);
  };

  return (
    <SafeAreaView style={styles.pantalla}>
      <Text variant="titleLarge" style={styles.titulo}>Mis notas</Text>
      <CuadroTextoRotulado rotulo="Nombre" placeholder="Ejemplo: Juan Diego" value={nombre} onChangeText={setNombre} />
      <CuadroTextoRotulado rotulo="Apellidos" placeholder="Ejemplo: Bolívar Ramos" value={apellidos} onChangeText={setApellidos} />
      <CursoPicker rotulo="Curso" curso={curso} onChangeCurso={setCurso} />

      <FlatList
        style={styles.lista}
        data={calificaciones}
        keyExtractor={(item) => item.asignatura}
        renderItem={({ item }) => (
          <VisorCalificacion
            calificacion={item}
            onPressSubirNota={() => setCalificaciones((actuales) => subirNota(actuales, item.asignatura))}
            onPressBajarNota={() => setCalificaciones((actuales) => bajarNota(actuales, item.asignatura))}
            onPressBorrarAsignatura={() => setCalificaciones((actuales) => borrarAsignatura(actuales, item.asignatura))}
          />
        )}
        ListEmptyComponent={<Text style={styles.vacio}>No hay asignaturas.</Text>}
        keyboardShouldPersistTaps="handled"
      />
      <View style={styles.pie}>
        <Text variant="titleLarge" style={styles.media}>Nota media: {notaMedia.toFixed(2)}</Text>
      </View>
      <FAB.Group
        visible
        open={fabAbierto}
        icon={fabAbierto ? 'close' : 'plus'}
        onStateChange={({ open }) => setFabAbierto(open)}
        backdropColor="rgba(0,0,0,0.8)"
        actions={[
          { icon: 'plus', label: 'Nueva asignatura', onPress: accionNuevaAsignatura },
          { icon: 'delete', label: 'Borrar notas', onPress: () => setCalificaciones((actuales) => resetearNotas(actuales)) },
        ]}
      />
      <FormularioNuevaAsignatura
        visible={alertaVisible}
        onPressAceptar={aceptarAsignatura}
        onPressCancelar={() => setAlertaVisible(false)}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <PantallaNotas />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#F4F6F8', padding: 20, gap: 16 },
  titulo: { textAlign: 'center', fontWeight: 'bold' },
  lista: { flex: 1 },
  vacio: { textAlign: 'center', padding: 16 },
  pie: { paddingBottom: 64 },
  media: { textAlign: 'center' },
});
