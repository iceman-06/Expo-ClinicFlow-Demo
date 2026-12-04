import { StyleProp, TextInput, TextStyle, View, ViewStyle } from 'react-native';

import { BetterText } from '@/components/better-text';
import { useState } from 'react';
interface InputBoxStyles {
  view?: StyleProp<ViewStyle>,
  label?: StyleProp<TextStyle>,
  input?: StyleProp<TextStyle>,
};

export function InputBox({ label, placeholder = "Type here...", style = {}, secure = false, val = '', onChangeText }: { label: string, placeholder?: string, style?: InputBoxStyles, secure?: boolean, val?: string, onChangeText?: (arg0: string) => unknown; }) {
  const [isFocused, setFocus] = useState(false);
  const [text, setText] = useState(val);
  
  const handleChange = (newtext: string) => {
    setText(newtext);
    if (onChangeText) {
      onChangeText(text);
    }
  }

  return (
    <View style={[{ flexDirection: 'row' }, style.view]}>
      <BetterText value={label} style={style.label} />
      <TextInput
        secureTextEntry={secure}
        style={[
          { fontFamily: 'Roboto-Regular', borderBottomWidth: 1, outline: 'none' },
          isFocused ? undefined : (text === '' ? {color: "#AAA"} : undefined), style.input
        ]}
        placeholder={isFocused ? '' : placeholder}
        onFocus={() => {setFocus(true)}}
        onBlur={() => {setFocus(false)}}
        value={text}
        onChangeText={newtext => handleChange(newtext)}
      />
    </View>
  );
}
