import React, { useState } from 'react';
import { Alert, Keyboard, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import CuadroTexto from './components/CuadroTexto';
import Boton from './components/Boton';
import Resultado from './components/Resultado';
import { getNivel } from './service/NivelImcService';

function numeroPositivo(texto: string): number | null {
  const limpio = texto.trim();
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(limpio)) return null;
  const numero = Number(limpio.replace(',', '.'));
  return Number.isFinite(numero) && numero > 0 ? numero : null;
}

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(-1);

  function calcularImc() {
    const pesoNumero = numeroPositivo(peso);
    const alturaNumero = numeroPositivo(altura);
    if (pesoNumero === null) {
      Alert.alert('Peso incorrecto', 'Introduce un peso positivo con un máximo de dos decimales.');
      return;
    }
    if (alturaNumero === null) {
      Alert.alert('Altura incorrecta', 'Introduce una altura positiva en metros con un máximo de dos decimales.');
      return;
    }

    const valor = pesoNumero / (alturaNumero * alturaNumero);
    try {
      const nivel = getNivel(valor);
      console.log('Nivel de IMC:', nivel);
      Keyboard.dismiss();
      setImc(valor);
    } catch {
      Alert.alert('IMC fuera de rango', 'El resultado no corresponde a ninguno de los niveles disponibles. Comprueba los datos.');
    }
  }

  function cerrarResultado() {
    setImc(-1);
  }

  return (
    <View style={styles.contenedor}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Calculadora IMC</Text>
      <CuadroTexto icono="scale-bathroom" placeholder="Introduce tu peso en kilos" value={peso} onChangeText={setPeso} />
      <CuadroTexto icono="human-male-height" placeholder="Introduce tu altura en metros" value={altura} onChangeText={setAltura} />
      <Boton texto="Calcular IMC" onPress={calcularImc} />

      {imc !== -1 && (
        <Modal transparent animationType="slide" visible onRequestClose={cerrarResultado}>
          <View style={styles.overlay}>
            <Pressable style={styles.fondoModal} onPress={cerrarResultado} accessibilityLabel="Cerrar resultado" />
            <View style={styles.pestana}>
              <ScrollView contentContainerStyle={styles.contenidoModal}>
                <Resultado imc={imc} />
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 20,
    gap: 16,
    backgroundColor: '#F0F4F8',
  },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginTop: 32, marginBottom: 16 },
  overlay: { flex: 1, justifyContent: 'flex-end' },
  fondoModal: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 80 },
  pestana: {
    height: '70%',
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 10,
    zIndex: 81,
    overflow: 'hidden',
  },
  contenidoModal: { padding: 6 },
});
