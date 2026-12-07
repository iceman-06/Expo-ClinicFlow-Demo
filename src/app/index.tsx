import { BetterText } from '@/components/better-text';
import { BetterButton, SingleSelectButtonGroup } from '@/components/buttons';
import { InputBox } from '@/components/input-box';
import { useObjectState } from '@/hooks/states';
import { useAccoutStore } from '@/store/useGlobalStore';
import { AccountType } from '@/types/data.types';
import { getMonthLength } from '@/utils/date';
import {
	AddressProblematicScenarios,
	DOBProblematicScenarios,
	EmailProblematicScenarios,
	NameProblematicScenarios,
	PasswordProblematicScenarios,
	PhoneProblematicScenarios,
	validateAddress,
	validateDOB,
	validateEmail,
	validateName,
	validatePassword,
	validatePhone,
} from '@/utils/validity';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
	KeyboardAvoidingView,
	Pressable,
	ScrollView,
	StyleSheet,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
	const router = useRouter();

	const [form, setForm] = useObjectState({
		name: '',
		dob: '',
		address: '',
		phone: '',
		email: '',
		password: '',
	});

	const [validity, setValidity] = useObjectState({
		name: 1,
		dob: 1,
		address: 1,
		phone: 1,
		email: 1,
		password: 1,
	});

	const [isSignup, setIsSignup] = useState(false);
	const [isStaff, setIsStaff] = useState(false);
	const [isPasswordSecure, setIsPasswordSecure] = useState(true);

	const accountData = useAccoutStore((state) => state.data);
	const updateAccountData = useAccoutStore((state) => state.updateData);

	const handleLogin = () => {
		if (validity.email === 0 && validity.password === 0) {
			router.push('/patient/home');
		}
	};

	const handleSignup = () => {
		let dobArr = form.dob.split('-');
		let phoneSegments = form.phone.split('-');

		updateAccountData({
			name: form.name.split(' '),
			dob: isStaff
				? accountData.dob
				: {
						day: Math.max(
							Math.min(Number(dobArr[0]), getMonthLength(Number(dobArr[1]))),
							0,
						),
						month: Number(dobArr[1]),
						year: Number(dobArr[2]),
					},
			address: isStaff ? accountData.address : form.address,
			phone: {
				calling: '1',
				area: phoneSegments[0],
				prefix: phoneSegments[1],
				line: phoneSegments[2],
			},
			email: form.email,
			password: form.password,
			role: isStaff ? AccountType['staff'] : AccountType['patient'],
		});

		if (
			validity.email === 0 &&
			validity.password === 0 &&
			validity.name === 0 &&
			validity.phone === 0 &&
			((validity.address === 0 && validity.dob === 0) || !isStaff)
		) {
			router.push('/patient/home');
		}
	};

	return (
		<SafeAreaView style={{ alignItems: 'center' }}>
			<View style={{ maxWidth: 512, width: '75%' }}>
				<BetterText style={styles.title}>
					{isSignup ? 'Signup' : 'Login'}
				</BetterText>
				<KeyboardAvoidingView>
					<ScrollView>
						<SingleSelectButtonGroup
							style={{ text: { fontSize: 16 } }}
							options={[
								{
									title: 'Patient',
									activeBG: accountData.theme.Primary,
									activeFG: accountData.theme.White,
									inactiveBG: accountData.theme.Secondary,
									inactiveFG: accountData.theme.Black,
									onSelect: () => {
										setIsStaff(false);
									},
								},
								{
									title: 'Staff',
									activeBG: accountData.theme.Primary,
									activeFG: accountData.theme.White,
									inactiveBG: accountData.theme.Secondary,
									inactiveFG: accountData.theme.Black,
									onSelect: () => {
										setIsStaff(true);
									},
								},
							]}
						/>
						{isSignup ? (
							<View>
								<InputBox
									label='Name:'
									style={{
										view: styles.inputBoxView,
										label: styles.inputBoxLabel,
										input: styles.inputBoxInput,
									}}
									placeholder='John Smith'
									onChangeText={(text) => {
										setForm('name')(text);
										setValidity('name')(validateName(text));
									}}
									val={form.name}
									autoCapitalize='words'
								/>
								{isStaff ? undefined : (
									<View>
										<InputBox
											label='DOB:'
											style={{
												view: styles.inputBoxView,
												label: styles.inputBoxLabel,
												input: styles.inputBoxInput,
											}}
											placeholder='21-9-1992'
											onChangeText={(text) => {
												setForm('dob')(text);
												setValidity('dob')(validateDOB(text));
											}}
											val={form.dob}
										/>
										<InputBox
											label='Address:'
											style={{
												view: styles.inputBoxView,
												label: styles.inputBoxLabel,
												input: styles.inputBoxInput,
											}}
											placeholder='K1P1J1'
											onChangeText={(text) => {
												setForm('address')(text);
												setValidity('address')(validateAddress(text));
											}}
											val={form.address}
										/>
									</View>
								)}
								<InputBox
									label='Phone:'
									style={{
										view: styles.inputBoxView,
										label: styles.inputBoxLabel,
										input: styles.inputBoxInput,
									}}
									placeholder='519-678-1234'
									onChangeText={(text) => {
										setForm('phone')(text);
										setValidity('phone')(validatePhone(text));
									}}
									val={form.phone}
									keyboardType='phone-pad'
								/>
							</View>
						) : undefined}
						<InputBox
							label='Email:'
							style={{
								view: styles.inputBoxView,
								label: styles.inputBoxLabel,
								input: styles.inputBoxInput,
							}}
							onChangeText={(text) => {
								setForm('email')(text);
								setValidity('email')(validateEmail(text));
							}}
							keyboardType='email-address'
							autoCapitalize='none'
						/>
						<View style={{ flexDirection: 'row' }}>
							<InputBox
								label='Password:'
								style={{
									view: styles.inputBoxView,
									label: styles.inputBoxLabel,
									input: styles.inputBoxInput,
								}}
								secure={isPasswordSecure}
								onChangeText={(text) => {
									setForm('password')(text);
									setValidity('password')(validatePassword(text));
								}}
								autoCapitalize='none'
							/>
							<Pressable
								style={{ alignSelf: 'center' }}
								onPress={() => setIsPasswordSecure(!isPasswordSecure)}
							>
								<MaterialDesignIcons
									name='eye-outline'
									style={{ fontSize: 20 }}
								/>
							</Pressable>
						</View>
						<BetterButton
							title={isSignup ? 'Signup' : 'Login'}
							style={{
								button: { backgroundColor: accountData.theme.Primary },
								text: { color: accountData.theme.White, fontSize: 20 },
							}}
							onPress={isSignup ? handleSignup : handleLogin}
						/>
						<BetterButton
							title="Don't have an account? Sign up"
							style={{
								button: {},
								text: { color: accountData.theme.Primary, fontSize: 18 },
							}}
							onPress={() => {
								setIsSignup(!isSignup);
							}}
						/>
						<BetterText
							style={{
								textAlign: 'center',
								fontSize: 15,
								fontWeight: '200',
								marginBottom: 8,
							}}
						>
							or continue with
						</BetterText>
						<View style={{ flexDirection: 'row', width: '100%' }}>
							<BetterButton
								title='Google'
								style={{
									button: styles.serviceButton,
									text: styles.serviceText,
								}}
							/>
							<BetterButton
								title='Microsoft'
								style={{
									button: styles.serviceButton,
									text: styles.serviceText,
								}}
							/>
							<BetterButton
								title='Apple'
								style={{
									button: styles.serviceButton,
									text: styles.serviceText,
								}}
							/>
						</View>
						{validity.name === 0 || !isSignup ? undefined : (
							<BetterText style={styles.formWarning}>
								{NameProblematicScenarios[validity.name]}
							</BetterText>
						)}
						{validity.dob === 0 || isStaff || !isSignup ? undefined : (
							<BetterText style={styles.formWarning}>
								{DOBProblematicScenarios[validity.dob]}
							</BetterText>
						)}
						{validity.address === 0 || isStaff || !isSignup ? undefined : (
							<BetterText style={styles.formWarning}>
								{AddressProblematicScenarios[validity.address]}
							</BetterText>
						)}
						{validity.phone === 0 || !isSignup ? undefined : (
							<BetterText style={styles.formWarning}>
								{PhoneProblematicScenarios[validity.phone]}
							</BetterText>
						)}
						{validity.email === 0 ? undefined : (
							<BetterText style={styles.formWarning}>
								{EmailProblematicScenarios[validity.email]}
							</BetterText>
						)}
						{validity.password === 0 ? undefined : (
							<BetterText style={styles.formWarning}>
								{PasswordProblematicScenarios[validity.password]}
							</BetterText>
						)}
					</ScrollView>
				</KeyboardAvoidingView>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	formWarning: {
		color: '#F00',
		fontWeight: 'bold',
		fontSize: 16,
		paddingTop: 8,
	},

	serviceButton: {
		borderWidth: 1,
		borderColor: '#CCC',
		flex: 1,
	},

	serviceText: {
		color: '#888',
	},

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
