import {
  AccountInfoPopup,
  NavigationBarPatient,
} from '@/components/patient/common';
import { TopBar } from '@/components/top-bar';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
	const router = useRouter();

	const [isVisibleAccInfo, setIsVisibleAccInfo] = useState(false);

	return (
		<SafeAreaView>
			<TopBar title='Settings' onAccPress={() => setIsVisibleAccInfo(true)} />
			<NavigationBarPatient />
			<AccountInfoPopup
				visible={isVisibleAccInfo}
				onClose={() => setIsVisibleAccInfo(false)}
				onLogout={() => {
					router.push('/');
					setIsVisibleAccInfo(false);
				}}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({});
