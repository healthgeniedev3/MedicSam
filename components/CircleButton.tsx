import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable, View } from "react-native";

type Props = {
	onPress: () => void;
};

export default function CircleButton({ onPress }: Props) {
	return (
		<View className="w-[84px] h-[84px] mx-[60px] border-4 border-[#ffd33d] rounded-full p-[3px]">
			<Pressable
				onPress={onPress}
				accessibilityRole="button"
				className="h-full w-full rounded-full bg-white items-center justify-center"
			>
				<MaterialIcons name="add" size={38} color="#25292e" />
			</Pressable>
		</View>
	);
}
