import { BetterText } from '@/components/better-text';
import { useState } from 'react';
import { AutoCapitalize, KeyboardTypeOptions, StyleProp, TextInput, TextStyle, View, ViewStyle } from 'react-native';

interface InputBoxStyles {
  view?: StyleProp<ViewStyle>,
  label?: StyleProp<TextStyle>,
  input?: StyleProp<TextStyle>,
};

interface InputBoxProps {
  label: string,
  placeholder?: string,
  style?: InputBoxStyles,
  secure?: boolean,
  val?: string,
  onChangeText?: (arg0: string) => unknown,
  keyboardType?: KeyboardTypeOptions,
  autoCapitalize?: AutoCapitalize,
};

export function InputBox({ label, placeholder = "Type here...", style = {}, secure = false, val = '', onChangeText, keyboardType, autoCapitalize }: InputBoxProps) {
  const [isFocused, setFocus] = useState(false);
  const [text, setText] = useState(val);

  const handleChange = (newtext: string) => {
    setText(newtext);
    if (onChangeText) {
      onChangeText(newtext);
    }
  };

  return (
    <View style={[{ flexDirection: 'row', flex: 1 }, style.view]}>
      <BetterText style={style.label}>{label}</BetterText>
      <TextInput
        secureTextEntry={secure}
        style={[
          { fontFamily: 'Roboto', borderBottomWidth: 1, outline: 'none' },
          isFocused ? undefined : (text === '' ? { color: "#AAA" } : undefined), style.input
        ]}
        placeholder={isFocused ? '' : placeholder}
        onFocus={() => { setFocus(true); }}
        onBlur={() => { setFocus(false); }}
        value={text}
        onChangeText={newtext => handleChange(newtext)}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
}