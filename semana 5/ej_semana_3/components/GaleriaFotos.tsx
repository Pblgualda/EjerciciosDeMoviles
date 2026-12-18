import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import FotoGaleria from './FotoGaleria';

type GaleriaFotosProps = { fotos: ImageSourcePropType[] };

export default function GaleriaFotos({ fotos }: GaleriaFotosProps) {
  return (
    <View style={styles.galeria}>
      <FlatList
        data={fotos}
        horizontal
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => <FotoGaleria foto={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({ galeria: { height: 300 } });
