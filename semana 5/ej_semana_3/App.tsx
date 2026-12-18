import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, useColorScheme, View } from 'react-native';
import type { ColorSchemeName, ImageSourcePropType } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Cabecera from './components/Cabecera';
import Titulo from './components/Titulo';
import GaleriaFotos from './components/GaleriaFotos';
import GaleriaRutas from './components/GaleriaRutas';
import GaleriaAlojamientos from './components/GaleriaAlojamientos';
import { TEMA_CLARO } from './themes/TemaClaro';
import { TEMA_OSCURO } from './themes/TemaOscuro';

export default function App() {
  const LISTA_ACTIVIDADES: ImageSourcePropType[] = [
    require('./assets/actividad1.jpg'),
    require('./assets/actividad2.jpg'),
    require('./assets/actividad3.jpg'),
    require('./assets/actividad4.jpg'),
    require('./assets/actividad5.jpg'),
  ];
  const RUTAS: Record<string, ImageSourcePropType> = {
    'Albaicín': require('./assets/mejores1.jpg'),
    Sacromonte: require('./assets/mejores2.jpg'),
    'El Centro': require('./assets/mejores3.jpg'),
  };
  const LISTA_ALOJAMIENTOS: ImageSourcePropType[] = [
    require('./assets/alojamiento1.jpg'),
    require('./assets/alojamiento2.jpg'),
    require('./assets/alojamiento3.jpg'),
    require('./assets/alojamiento4.jpg'),
  ];

  const temaDispositivo: ColorSchemeName = useColorScheme();
  const temaActivo = temaDispositivo === 'dark' ? TEMA_OSCURO : TEMA_CLARO;

  useEffect(() => {
    console.log('Tema del dispositivo:', temaDispositivo);
  }, [temaDispositivo]);

  return (
    <View style={[styles.principal, { backgroundColor: temaActivo.colorFondo }]}>
      <StatusBar style={temaDispositivo === 'dark' ? 'light' : 'dark'} />
      <ScrollView>
        <Cabecera tema={temaDispositivo} />
        <View style={styles.contenedorSecundario}>
          <Titulo texto="Qué hacer en Granada" color={temaActivo.colorTitulo} />
          <GaleriaFotos fotos={LISTA_ACTIVIDADES} />
          <Titulo texto="Las mejores rutas" color={temaActivo.colorTitulo} />
          <GaleriaRutas fotos={RUTAS} color={temaActivo.colorTextoFoto} />
          <Titulo texto="Los mejores alojamientos" color={temaActivo.colorTitulo} />
          <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  principal: { flex: 1 },
  contenedorSecundario: { flex: 1, padding: 15 },
});
