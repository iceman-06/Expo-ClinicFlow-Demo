import { BetterText } from '@/components/better-text';
import { BetterButton, SingleSelectButtonGroup } from '@/components/buttons';
import { InputBox } from '@/components/input-box';
import { useObjectState } from '@/hooks/states';
import { useAccoutStore } from '@/store/useGlobalStore';
import { AccountType } from '@/types/data.types';
import { getMonthLength } from '@/utils/date';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();

  const [form, setForm] = useObjectState({
    name: '',
    dob: '',
    addr: '',
    phone: '',
    email: '',
    password: '',
  });

  const [isSignup, setIsSignup] = useState(false);
  const [isStaff, setIsStaff] = useState(false);
  const [isPasswordSecure, setIsPasswordSecure] = useState(true);

  const accountData = useAccoutStore((state) => state.data);
  const updateAccountData = useAccoutStore((state) => state.updateData);

  const handleLogin = () => {
    router.push('/patient/home');
  };

  const handleSignup = () => {
    let dobArr = form.dob.split('-');
    let phoneArr = form.phone.split('-');
    let nameArr = form.name.split(' ');

    if (dobArr.length != 3) {
      if (dobArr[0] === '') {
        dobArr = ['1', '1', '1999'];
      }
      else if (dobArr[1] === undefined) {
        dobArr = [phoneArr[0], '1', '1999'];
      }
      else {
        dobArr = [phoneArr[0], phoneArr[1], '1999'];
      }
    }

    if (phoneArr.length != 3) {
      if (phoneArr[0] === '') {
        phoneArr = ['123', '456', '7890'];
      }
      else if (phoneArr[1] === undefined) {
        phoneArr = [phoneArr[0], '456', '7890'];
      }
      else {
        phoneArr = [phoneArr[0], phoneArr[1], '7890'];
      }
    }

    if (nameArr.length === 1) {
      if (nameArr[0] === '') {
        nameArr = ['First', 'Last'];
      }
      else {
        nameArr = [nameArr[0], 'Last'];
      }
    }

    updateAccountData({
      name: nameArr,
      dob: {
        day: Math.max(Math.min(Number(dobArr[0]), getMonthLength(Number(dobArr[1]))), 0),
        month: Number(dobArr[1]),
        year: Number(dobArr[2]),
      },
      address: form.addr,
      phone: {
        calling: 1,
        area: Number(phoneArr[0]),
        prefix: Number(phoneArr[1]),
        line: Number(phoneArr[2]),
      },
      email: form.email,
      password: form.password,
      role: isStaff ? AccountType['staff'] : AccountType['patient'],
    });
  };

  return (
    <SafeAreaView style={{ alignItems: 'center' }}>
      <View style={{maxWidth: 512, width: '75%'}}>
        <BetterText style={styles.title}>
          {isSignup ? 'Signup' : 'Login'}
        </BetterText>
        <KeyboardAvoidingView>
          <ScrollView>
            <SingleSelectButtonGroup style={{ button: { width: '50%' }, text: { fontSize: 16 } }} options={[
              {
                title: 'Patient',
                activeBG: accountData.theme.Primary,
                activeFG: accountData.theme.White,
                inactiveBG: accountData.theme.Secondary,
                inactiveFG: accountData.theme.Black,
                onSelect: () => { setIsStaff(false); },
              },
              {
                title: 'Staff',
                activeBG: accountData.theme.Primary,
                activeFG: accountData.theme.White,
                inactiveBG: accountData.theme.Secondary,
                inactiveFG: accountData.theme.Black,
                onSelect: () => { setIsStaff(true); },
              },
            ]} />
            {isSignup ? (
              <View>
                <InputBox label='Name:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} placeholder='John Smith' onChangeText={setForm('name')} val={form.name} autoCapitalize='words' />
                {isStaff ? undefined : (
                  <View>
                    <InputBox label='DOB:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} placeholder='21-9-1992' onChangeText={setForm('dob')} val={form.dob} />
                    <InputBox label='Address:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} placeholder='K1P-1J1' onChangeText={setForm('addr')} val={form.addr} />
                  </View>
                )}
                <InputBox label='Phone:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} placeholder='519-678-1234' onChangeText={setForm('phone')} val={form.phone} keyboardType='phone-pad' />
              </View>
            ) : undefined}
            <InputBox label='Email:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} onChangeText={setForm('email')} keyboardType='email-address' autoCapitalize='none' />
            <View style={{ flexDirection: 'row' }}>
              <InputBox label='Password:' style={{ view: styles.inputBoxView, label: styles.inputBoxLabel, input: styles.inputBoxInput }} secure={isPasswordSecure} onChangeText={setForm('password')} autoCapitalize='none' />
              <Pressable style={{ alignSelf: 'center' }} onPress={() => setIsPasswordSecure(!isPasswordSecure)}>
                <MaterialDesignIcons name='eye-outline' style={{ fontSize: 20 }} />
              </Pressable>
            </View>
            <BetterButton title={isSignup ? 'Signup' : 'Login'} style={{ button: { backgroundColor: accountData.theme.Primary }, text: { color: accountData.theme.White, fontSize: 20 } }} onPress={isSignup ? handleSignup : handleLogin} />
            <BetterButton title="Don't have an account? Sign up" style={{ button: {}, text: { color: accountData.theme.Primary, fontSize: 18 } }} onPress={() => { setIsSignup(!isSignup); }} />
            <BetterText style={{ textAlign: 'center', fontSize: 15, fontWeight: '200', marginBottom: 8 }}>
              or continue with
            </BetterText>
            <View style={{ flexDirection: 'row', width: '100%' }}>
              <BetterButton title='Google' style={{ button: { borderWidth: 1, borderColor: "#CCC", width: '33%' }, text: { color: "#888" } }} />
              <BetterButton title='Microsoft' style={{ button: { borderWidth: 1, borderColor: "#CCC", width: '34%' }, text: { color: "#888" } }} />
              <BetterButton title='Apple' style={{ button: { borderWidth: 1, borderColor: "#CCC", width: '33%' }, text: { color: "#888" } }} />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  inputBoxView: {
    marginVertical: 16,
  },

  inputBoxLabel: {
    width: '25%',
    minWidth: 90,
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
    marginBottom: 12,
    marginTop: 12,
    fontWeight: 'bold',
  },
});
