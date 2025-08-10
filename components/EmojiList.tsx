import { Image } from "expo-image";
import { useState } from "react";
import {
	FlatList,
	ImageSourcePropType,
	Platform,
	Pressable,
} from "react-native";

type Props = {
	onSelect: (image: ImageSourcePropType) => void;
	onCloseModal: () => void;
};

export default function EmojiList({ onSelect, onCloseModal }: Props) {
	const [emoji] = useState<ImageSourcePropType[]>([
		require("../assets/images/emoji1.png"),
		require("../assets/images/emoji2.png"),
		require("../assets/images/emoji3.png"),
		require("../assets/images/emoji4.png"),
		require("../assets/images/emoji5.png"),
		require("../assets/images/emoji6.png"),
	]);

	return (
		<FlatList
			horizontal
			showsHorizontalScrollIndicator={Platform.OS === "web"}
			data={emoji}
			contentContainerClassName="rounded-t-[10px] px-5 flex-row items-center justify-between"
			renderItem={({ item, index }) => (
				<Pressable
					key={index}
					onPress={() => {
						onSelect(item);
						onCloseModal();
					}}
				>
					<Image source={item} className="w-[100px] h-[100px] mr-5" />
				</Pressable>
			)}
		/>
	);
}
