import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { Href, usePathname, useRouter } from 'expo-router';
import { Pressable, StyleProp, TextStyle, View } from 'react-native';

interface NavigationBarOption {
	path: Href;
	icon: React.ComponentProps<typeof MaterialDesignIcons>['name'];
	primary: string;
	secondary: string;
}

interface NavigationBarProps {
	options: NavigationBarOption[];
	style: StyleProp<TextStyle>;
}

export function NavigationBar({ options, style }: NavigationBarProps) {
	const router = useRouter();
	const pathname = usePathname();

	return (
		<View
			style={{
				position: 'absolute',
				bottom: 0,
				flexDirection: 'row',
				justifyContent: 'center',
				gap: '10%',
				width: '100%',
				marginBottom: 16,
			}}
		>
			{options.map((option, index) => (
				<Pressable
					key={index}
					onPress={() => {
						if (pathname !== option.path) router.push(option.path);
					}}
				>
					<MaterialDesignIcons
						name={option.icon}
						style={[
							style,
							{
								color:
									option.path === pathname ? option.primary : option.secondary,
							},
						]}
					/>
				</Pressable>
			))}
		</View>
	);
}
