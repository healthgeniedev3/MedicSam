import React from "react";
import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	TouchableWithoutFeedback,
	ViewStyle,
} from "react-native";

interface Props {
	children: React.ReactNode;
	style?: ViewStyle;
}

export const KeyboardAvoidingWrapper: React.FC<Props> = ({
	children,
	style,
}) => {
	return (
		<KeyboardAvoidingView
			style={[{ flex: 1 }, style]}
			behavior={Platform.OS === "ios" ? "padding" : "height"}
			keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
		>
			<ScrollView
				contentContainerStyle={{ flexGrow: 1 }}
				keyboardShouldPersistTaps="handled"
			>
				<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
					{children}
				</TouchableWithoutFeedback>
			</ScrollView>
		</KeyboardAvoidingView>
	);
};
