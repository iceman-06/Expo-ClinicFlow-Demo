import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BetterText } from '@/components/better-text';
import { BetterButton, SingleSelectButtonGroup } from '@/components/buttons';
import { InputBox } from '@/components/input-box';
import { useState } from 'react';

const enum Colours {
  Primary = "#106C67",
  Secondary = "#dbece7",
  White = "#FFF",
  Black = "#000",
}

export default function HomeScreen() {
  const [isSignup, setIsSignup] = useState(false);
  const [isStaff, setIsStaff] = useState(false);
  const [name, setName] = useState('');
  const [dob, setDOB] = useState('');
  const [addr, setAddr] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaProvider style={{ alignItems: 'center' }}>
      <View>
        <BetterText value={isSignup ? 'Signup' : 'Login'} style={styles.title} />
        <SingleSelectButtonGroup style={{ button: { width: 224 }, text: { fontSize: 16 } }} options={[
          {
            title: 'Patient',
            activeBG: Colours.Primary,
            activeFG: Colours.White,
            inactiveBG: Colours.Secondary,
            inactiveFG: Colours.Black,
            onSelect: () => {setIsStaff(false)},
          },
          {
            title: 'Staff',
            activeBG: Colours.Primary,
            activeFG: Colours.White,
            inactiveBG: Colours.Secondary,
            inactiveFG: Colours.Black,
            onSelect: () => {setIsStaff(true)},
          },
        ]} />
        {isSignup ? (
          <View>
            <InputBox label='Name:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} placeholder='John Smith' onChangeText={setName} val={name}/>
            {isStaff ? undefined : (
              <View>
                <InputBox label='DOB:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }}  placeholder='21-9-1992' onChangeText={setDOB} val={dob}/>
                <InputBox label='Address:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }}  placeholder='K1P-1J1' onChangeText={setAddr} val={addr}/>
              </View>
            )}
            <InputBox label='Phone:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }}  placeholder='519-678-1234' onChangeText={setPhone} val={phone}/>
          </View>
        ) : undefined}
        <InputBox label='Email:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} onChangeText={setEmail}/>
        <InputBox label='Password:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} secure={true} onChangeText={setPassword}/>
        <BetterButton title={isSignup ? 'Signup' : 'Login'} style={{ button: { backgroundColor: Colours.Primary }, text: { color: Colours.White, fontSize: 20 } }} />
        <BetterButton title="Don't have an account? Sign up" style={{ button: {}, text: { color: Colours.Primary, fontSize: 18 } }} onPress={() => {setIsSignup(!isSignup)}}/>
        <BetterText value='or continue with' style={{ textAlign: 'center', fontSize: 15, fontFamily: 'Roboto-Light' }} />
        <View style={{ flexDirection: 'row', width: '100%' }}>
          <BetterButton title='Google' style={{ button: { borderWidth: 1, borderColor: "#CCC", width: '33%' }, text: { color: "#888" } }} />
          <BetterButton title='Microsoft' style={{ button: { borderWidth: 1, borderColor: "#CCC", width: '34%' }, text: { color: "#888" } }} />
          <BetterButton title='Apple' style={{ button: { borderWidth: 1, borderColor: "#CCC", width: '33%' }, text: { color: "#888" } }} />
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  inputBoxView: {
    marginVertical: 16,
  },

  inputBoxLabel: {
    width: 128,
    fontSize: 18,
    paddingVertical: 8,
  },

  inputBoxInput: {
    width: '100%',
    fontSize: 18,
    paddingHorizontal: 8,
  },

  title: {
    fontSize: 36,
    fontFamily: 'Roboto-Bold',
  },
});
