import React from 'react';
import { FlatList } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import FotoAlojamiento from './FotoAlojamiento';

type GaleriaAlojamientosProps = { fotos: ImageSourcePropType[] };

export default function GaleriaAlojamientos({ fotos }: GaleriaAlojamientosProps) {
  return (
    <FlatList
      data={fotos}
      numColumns={2}
      keyExtractor={(_, index) => String(index)}
      renderItem={({ item }) => <FotoAlojamiento foto={item} />}
      scrollEnabled={false}
    />
  );
}
