import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { CURSOS, type Curso } from '../model/model';
import { getCurso } from '../utils/CursoUtils';

type Props = {
  rotulo: string;
  curso: Curso;
  onChangeCurso: (curso: Curso) => void;
};

export default function CursoPicker({ rotulo, curso, onChangeCurso }: Props) {
  const [idCursoSeleccionado, setIdCursoSeleccionado] = useState(curso.id);

  useEffect(() => {
    onChangeCurso(getCurso(idCursoSeleccionado));
  }, [idCursoSeleccionado, onChangeCurso]);

  return (
    <View style={{ gap: 6 }}>
      <Text variant="titleSmall">{rotulo}</Text>
      <View style={{ borderWidth: 1, borderColor: '#79747E', borderRadius: 4, backgroundColor: '#FFFBFE', overflow: 'hidden' }}>
        <Picker
          accessibilityLabel={rotulo}
          selectedValue={idCursoSeleccionado}
          onValueChange={(id: string) => setIdCursoSeleccionado(id)}
          style={{ marginLeft: 8, color: '#1C1B1F' }}
          dropdownIconColor="#1C1B1F"
        >
          {CURSOS.map((item) => <Picker.Item key={item.id} label={item.nombre} value={item.id} />)}
        </Picker>
      </View>
    </View>
  );
}
