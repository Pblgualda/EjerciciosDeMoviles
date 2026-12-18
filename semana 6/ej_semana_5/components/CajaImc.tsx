import React from 'react';
import { FlatList } from 'react-native';
import { NIVELES_IMC } from '../service/NivelImcService';
import VisorNivel from './VisorNivel';

type CajaImcProps = { idDestacado: number };

export default function CajaImc({ idDestacado }: CajaImcProps) {
  return (
    <FlatList
      style={{ width: '100%' }}
      data={NIVELES_IMC}
      keyExtractor={(nivel) => String(nivel.id)}
      renderItem={({ item }) => <VisorNivel nivel={item} seleccionado={item.id === idDestacado} />}
      scrollEnabled={false}
      showsVerticalScrollIndicator={false}
    />
  );
}
