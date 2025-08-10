import { Image } from "expo-image";
import { cssInterop } from "nativewind";
import { ImageSourcePropType } from "react-native";

type Props = {
	imgSource: ImageSourcePropType;
	selectedImage?: string;
};

cssInterop(Image, { className: "style" });

export default function ImageViewer({ imgSource, selectedImage }: Props) {
	const imageSource = selectedImage ? { uri: selectedImage } : imgSource;

	return (
		<Image
			source={imageSource}
			contentFit="cover"
			contentPosition="center"
			className="w-full h-full"
			style={
				{
					// width: "100%",
					// height: "100%",
				}
			}
		/>
	);
}
