import { StyleProp, Text, TextStyle } from 'react-native';

export function BetterText({ value, style = {} }: { value: string, style?: StyleProp<TextStyle>; }) {
  return (
    <Text style={[{ fontFamily: 'Roboto-Regular' }, style]}>{value}</Text>
  );
}