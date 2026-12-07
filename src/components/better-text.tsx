import { ReactNode } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';

interface BetterTextProps {
  children: ReactNode,
  style?: StyleProp<TextStyle>,
};

export function BetterText({ children, style = {} }: BetterTextProps) {
  return (
    <Text style={[{ fontFamily: 'Roboto' }, style]}>
      {children}
    </Text>
  );
}