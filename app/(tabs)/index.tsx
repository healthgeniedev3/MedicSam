import domtoimage from "dom-to-image";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import { useRef, useState } from "react";
import { ImageSourcePropType, Platform, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { captureRef } from "react-native-view-shot";

import Button from "@/components/Button";
import CircleButton from "@/components/CircleButton";
import EmojiList from "@/components/EmojiList";
import EmojiPicker from "@/components/EmojiPicker";
import EmojiSticker from "@/components/EmojiSticker";
import IconButton from "@/components/IconButton";
import ImageViewer from "@/components/ImageViewer";

const PlaceholderImage = require("@/assets/images/background-image.png");

export default function Index() {
	const [selectedImage, setSelectedImage] = useState<string | undefined>(
		undefined
	);
	const [showAppOptions, setShowAppOptions] = useState<boolean>(false);
	const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
	const [pickedEmoji, setPickedEmoji] = useState<
		ImageSourcePropType | undefined
	>(undefined);
	const [status, requestPermission] = MediaLibrary.usePermissions();
	const imageRef = useRef<View>(null);

	if (status === null) {
		requestPermission();
	}

	const pickImageAsync = async () => {
		let result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ["images"],
			allowsEditing: true,
			quality: 1,
		});

		if (!result.canceled) {
			setSelectedImage(result.assets[0].uri);
			setShowAppOptions(true);
		} else {
			alert("You did not select any image.");
		}
	};

	const onReset = () => {
		setShowAppOptions(false);
	};

	const onAddSticker = () => {
		setIsModalVisible(true);
	};

	const onModalClose = () => {
		setIsModalVisible(false);
	};

	const onSaveImageAsync = async () => {
		if (Platform.OS !== "web") {
			try {
				const localUri = await captureRef(imageRef, {
					height: 440,
					quality: 1,
				});

				await MediaLibrary.saveToLibraryAsync(localUri);
				if (localUri) {
					alert("Saved!");
				}
			} catch (e) {
				console.log(e);
			}
		} else {
			try {
				const dataUrl = await domtoimage.toJpeg(imageRef.current, {
					quality: 0.95,
					width: 320,
					height: 440,
				});

				let link = document.createElement("a");
				link.download = "sticker-smash.jpeg";
				link.href = dataUrl;
				link.click();
			} catch (e) {
				console.log(e);
			}
		}
	};

	return (
		<GestureHandlerRootView className="flex-1">
			<View className="flex-1 items-center bg-slate-900">
				<View className="w-full h-full flex-[0.66] rounded-xl p-5">
					<View
						ref={imageRef}
						collapsable={false}
						className="flex-1 flex rounded-3xl overflow-hidden"
					>
						<ImageViewer
							imgSource={PlaceholderImage}
							selectedImage={selectedImage}
						/>
						{pickedEmoji && (
							<EmojiSticker
								imageSize={40}
								stickerSource={pickedEmoji}
							/>
						)}
					</View>
				</View>

				{showAppOptions ? (
					// <View className="justify-center bg-slate-400 absolute bottom-6">
					<View className="items-center flex-[0.33] justify-evenly">
						<View className="flex-row items-center">
							<IconButton
								icon="refresh"
								label="Reset"
								onPress={onReset}
							/>
							<CircleButton onPress={onAddSticker} />
							<IconButton
								icon="save-alt"
								label="Save"
								onPress={onSaveImageAsync}
							/>
						</View>
					</View>
				) : (
					<View className="items-center flex-[0.33] justify-evenly">
						<Button
							label="Choose a photo"
							onPress={pickImageAsync}
							theme="primary"
						/>
						<Button
							label="Use this photo"
							onPress={() => setShowAppOptions(true)}
						/>
					</View>
				)}
				<EmojiPicker isVisible={isModalVisible} onClose={onModalClose}>
					<EmojiList
						onSelect={setPickedEmoji}
						onCloseModal={onModalClose}
					/>
				</EmojiPicker>
			</View>
		</GestureHandlerRootView>
	);
}
