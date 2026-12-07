import { useState } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import { BetterText } from '@/components/better-text';

interface BetterButtonStyles {
	button?: StyleProp<ViewStyle>;
	text?: StyleProp<TextStyle>;
}

interface SingleSelectButtonOption {
	title: string;
	activeFG: string;
	activeBG: string;
	inactiveFG: string;
	inactiveBG: string;
	onSelect?: (...args: any[]) => unknown;
}

interface BetterButtonProps {
	title: string;
	style?: BetterButtonStyles;
	onPress?: (...args: any[]) => unknown;
}

export function BetterButton({
	title,
	style = {},
	onPress,
}: BetterButtonProps) {
	const [isHovering, setHovering] = useState(false);
	const [isFocused, setFocus] = useState(false);

	return (
		<Pressable
			style={[styles.button, style.button]}
			onPress={onPress}
			onHoverIn={() => {
				setHovering(true);
			}}
			onHoverOut={() => {
				setHovering(false);
			}}
			onPressIn={() => {
				setFocus(true);
			}}
			onPressOut={() => {
				setFocus(false);
			}}
		>
			{isHovering ? (
				<View
					style={{
						...StyleSheet.absoluteFill,
						backgroundColor: '#000',
						opacity: isFocused ? 0.05 : 0.03,
					}}
				></View>
			) : undefined}
			<BetterText style={[styles.text, style.text]}>{title}</BetterText>
		</Pressable>
	);
}

interface SingleSelectButtonGroupProps {
	options: SingleSelectButtonOption[];
	style?: BetterButtonStyles;
	isVertical?: boolean;
}

export function SingleSelectButtonGroup({
	options,
	style = {},
	isVertical = false,
}: SingleSelectButtonGroupProps) {
	const [activeIndex, setActiveIndex] = useState(0);

	const handlePress = (index: number) => {
		setActiveIndex(index);
		if (options[index].onSelect) {
			options[index].onSelect();
		}
	};

	return (
		<View style={{ flexDirection: isVertical ? 'column' : 'row' }}>
			{options.map((option, index) => (
				<BetterButton
					key={index}
					title={option.title}
					onPress={() => handlePress(index)}
					style={{
						button: [
							style.button,
							{
								backgroundColor:
									index === activeIndex ? option.activeBG : option.inactiveBG,
							},
							{
								flex: 1,
							},
						],
						text: [
							style.text,
							{
								color:
									index === activeIndex ? option.activeFG : option.inactiveFG,
							},
						],
					}}
				/>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	button: {
		alignItems: 'center',
		paddingVertical: 8,
		borderRadius: 16,
		overflow: 'hidden',
	},

	text: {
		fontWeight: 'bold',
	},
});
