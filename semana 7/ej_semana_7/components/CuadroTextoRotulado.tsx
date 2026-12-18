import { View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';

type Props = {
  rotulo: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

export default function CuadroTextoRotulado({ rotulo, placeholder, value, onChangeText }: Props) {
  return (
    <View style={{ gap: 6 }}>
      <Text variant="titleSmall">{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        mode="outlined"
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
