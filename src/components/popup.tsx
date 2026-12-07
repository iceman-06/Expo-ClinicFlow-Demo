import { useAccoutStore } from '@/store/useGlobalStore';
import { ReactNode } from 'react';
import { Modal, View } from 'react-native';

interface PopupProps {
	children: ReactNode;
	visible: boolean;
}

export function Popup({ children, visible }: PopupProps) {
	const accountData = useAccoutStore((state) => state.data);

	return (
		<Modal transparent={true} animationType='fade' visible={visible}>
			<View
				style={{
					backgroundColor: 'rgba(0, 0, 0, 0.35)',
					width: '100%',
					height: '100%',
					alignItems: 'center',
					justifyContent: 'center',
				}}
			>
				<View
					style={{
						backgroundColor: accountData.theme.White,
						width: '75%',
						maxWidth: 512,
						padding: 24,
						borderRadius: 16,
					}}
				>
					{children}
				</View>
			</View>
		</Modal>
	);
}
