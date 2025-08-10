import { FontAwesome } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type Props = {
	label: string;
	theme?: "primary";
	onPress?: () => void;
};

export default function Button({ label, theme, onPress }: Props) {
	if (theme === "primary") {
		return (
			<View className="w-[320px] h-[68px] mx-5 items-center justify-center p-1 border-4 border-[#ffe602] rounded-2xl">
				<Pressable
					onPress={onPress}
					className="rounded-xl w-full h-full items-center justify-center flex-row gap-3 bg-white"
				>
					{/* match lineHeight to fontSize to avoid extra vertical padding */}
					<FontAwesome name="picture-o" size={16} color="#25292e" />
					<Text className="text-[#25292e] text-base">{label}</Text>
				</Pressable>
			</View>
		);
	}

	return (
		<View className="w-[320px] h-[68px] mx-5 items-center justify-center p-3">
			<Pressable
				className="rounded-lg w-full h-full items-center justify-center flex-row bg-[#25292e]"
				onPress={() => alert("You pressed a button.")}
			>
				<Text className="text-white text-base">{label}</Text>
			</Pressable>
		</View>
	);
}
