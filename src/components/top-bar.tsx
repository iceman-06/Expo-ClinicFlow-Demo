import { BetterText } from '@/components/better-text';
import { useAccoutStore } from '@/store/useGlobalStore';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { Pressable, View } from 'react-native';

interface TopBarProps {
	title: string;
	onInfoPress?: () => unknown;
	onAccPress?: () => unknown;
}

export function TopBar({ title, onInfoPress, onAccPress }: TopBarProps) {
	const accountData = useAccoutStore((state) => state.data);

	return (
		<View
			style={{
				position: 'absolute',
				width: '100%',
				flexDirection: 'row',
				justifyContent: 'space-between',
				padding: 8,
			}}
		>
			<Pressable onPress={onInfoPress}>
				<MaterialDesignIcons
					name='information-outline'
					style={{ fontSize: 36, color: accountData.theme.Primary }}
				/>
			</Pressable>
			<BetterText style={{ fontWeight: 'bold', fontSize: 36 }}>
				{title}
			</BetterText>
			<Pressable onPress={onAccPress}>
				<BetterText
					style={{
						backgroundColor: accountData.theme.Primary,
						borderRadius: '50%',
						color: accountData.theme.White,
						padding: 12,
						fontSize: 20,
						fontWeight: 'bold',
					}}
				>
					{accountData.name[0][0] +
						accountData.name[Math.max(accountData.name.length - 1, 0)][0]}
				</BetterText>
			</Pressable>
		</View>
	);
}
