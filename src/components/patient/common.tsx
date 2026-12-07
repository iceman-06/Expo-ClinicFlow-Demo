import { BetterText } from '@/components/better-text';
import { BetterButton } from '@/components/buttons';
import { NavigationBar } from '@/components/navigation-bar';
import { Popup } from '@/components/popup';
import { useAccoutStore } from '@/store/useGlobalStore';
import { AccountType } from '@/types/data.types';
import { StyleSheet, View } from 'react-native';

export function NavigationBarPatient() {
	const accountData = useAccoutStore((state) => state.data);

	return (
		<NavigationBar
			options={[
				{
					path: '/patient/home',
					icon: 'home',
					primary: accountData.theme.Primary,
					secondary: accountData.theme.Grey,
				},
				{
					path: '/patient/calendar',
					icon: 'calendar',
					primary: accountData.theme.Primary,
					secondary: accountData.theme.Grey,
				},
				{
					path: '/patient/profiles',
					icon: 'account-multiple',
					primary: accountData.theme.Primary,
					secondary: accountData.theme.Grey,
				},
				{
					path: '/patient/settings',
					icon: 'cog',
					primary: accountData.theme.Primary,
					secondary: accountData.theme.Grey,
				},
			]}
			style={{ color: accountData.theme.Primary, fontSize: 40 }}
		/>
	);
}

interface AccountInfoPopupProps {
	visible: boolean;
	onClose?: () => unknown;
	onLogout?: () => unknown;
}

export function AccountInfoPopup({
	visible,
	onClose,
	onLogout,
}: AccountInfoPopupProps) {
	const accountData = useAccoutStore((state) => state.data);

	return (
		<Popup visible={visible}>
			<BetterText
				style={{
					fontWeight: 'bold',
					fontSize: 24,
					marginBottom: 16,
					marginTop: 16,
				}}
			>
				Account Information
			</BetterText>
			<BetterText style={styles.p}>
				{'Account holder: ' + accountData.name.join(' ')}
			</BetterText>
			<BetterText style={styles.p}>{'Selected profile: '}</BetterText>
			<BetterText style={styles.p}>{'Client ID: '}</BetterText>
			<BetterText style={styles.p}>
				{'Account Type: ' + AccountType[accountData.role]}
			</BetterText>
			<BetterText style={styles.p}>
				{'Primary email: ' + accountData.email}
			</BetterText>
			<BetterText style={styles.p}>
				{'Primary Phone: ' +
					accountData.phone.area.toString() +
					'-' +
					accountData.phone.prefix.toString() +
					'-' +
					accountData.phone.line.toString()}
			</BetterText>
			<View
				style={{
					flexDirection: 'row',
					justifyContent: 'space-between',
					margin: 16,
					marginBottom: 0,
				}}
			>
				<BetterButton
					title='Logout'
					onPress={onLogout}
					style={{ text: { color: accountData.theme.Red, fontSize: 20 } }}
				/>
				<BetterButton
					title='Close'
					onPress={onClose}
					style={{ text: { color: accountData.theme.Primary, fontSize: 20 } }}
				/>
			</View>
		</Popup>
	);
}

const styles = StyleSheet.create({
	p: {
		fontSize: 20,
		marginBottom: 6,
	},
});
