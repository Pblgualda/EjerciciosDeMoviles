import { useEffect, useState } from 'react';
import { Button, Dialog, Portal, Text, TextInput } from 'react-native-paper';

type Props = {
  visible: boolean;
  onPressAceptar: (nombre: string) => void;
  onPressCancelar: () => void;
};

export default function FormularioNuevaAsignatura({ visible, onPressAceptar, onPressCancelar }: Props) {
  const [nombreAsignatura, setNombreAsignatura] = useState('');

  useEffect(() => {
    if (!visible) setNombreAsignatura('');
  }, [visible]);

  const aceptar = () => {
    const nombre = nombreAsignatura.trim();
    if (nombre) onPressAceptar(nombre);
  };

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onPressCancelar}>
        <Dialog.Icon icon="book-open-variant" />
        <Dialog.Title>Nueva asignatura</Dialog.Title>
        <Dialog.Content style={{ gap: 12 }}>
          <Text variant="bodyMedium">Introduce el nombre de la asignatura que quieres añadir:</Text>
          <TextInput
            mode="outlined"
            label="Nombre de la asignatura"
            left={<TextInput.Icon icon="book-education-outline" />}
            value={nombreAsignatura}
            onChangeText={setNombreAsignatura}
            onSubmitEditing={aceptar}
          />
        </Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={onPressCancelar}>Cancelar</Button>
          <Button mode="contained" icon="check" onPress={aceptar} disabled={!nombreAsignatura.trim()}>Aceptar</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}
