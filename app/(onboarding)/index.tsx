import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { router } from "expo-router";
import { cssInterop } from "nativewind";
import { useCallback, useRef, useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import Animated, {
	interpolate,
	runOnJS,
	SharedValue,
	useAnimatedScrollHandler,
	useAnimatedStyle,
	useSharedValue,
	withSpring,
} from "react-native-reanimated";

cssInterop(Image, { className: "style" });

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Ensure minimum width for web
const MIN_SCREEN_WIDTH = 320;
const EFFECTIVE_WIDTH = Math.max(SCREEN_WIDTH, MIN_SCREEN_WIDTH);

const ONBOARDING_KEY = "@onboarding_complete";

const slides = [
	{
		id: 1,
		title: "Welcome to MedicSam",
		description:
			"Your one-stop destination for all your medical needs and healthcare products.",
		image: require("../../assets/images/onboarding/onboarding-1.jpg"),
	},
	{
		id: 2,
		title: "Easy Shopping",
		description:
			"Browse through our wide range of products and order with just a few taps.",
		image: require("../../assets/images/onboarding/onboarding-2.jpg"),
	},
	{
		id: 3,
		title: "Fast Delivery",
		description:
			"Get your medicines and healthcare products delivered right to your doorstep.",
		image: require("../../assets/images/onboarding/onboarding-3.jpg"),
	},
];

interface SlideItem {
	id: number;
	title: string;
	description: string;
	image: number;
}

interface SlideProps {
	item: SlideItem;
	translateX: SharedValue<number>;
	index: number;
}

const Slide = ({ item, translateX, index }: SlideProps) => {
	const animatedStyle = useAnimatedStyle(() => {
		return {
			opacity: interpolate(
				translateX.value,
				[
					(index - 1) * EFFECTIVE_WIDTH,
					index * EFFECTIVE_WIDTH,
					(index + 1) * EFFECTIVE_WIDTH,
				],
				[0, 1, 0]
			),
			transform: [
				{
					scale: interpolate(
						translateX.value,
						[
							(index - 1) * SCREEN_WIDTH,
							index * SCREEN_WIDTH,
							(index + 1) * SCREEN_WIDTH,
						],
						[0.5, 1, 0.5]
					),
				},
			],
		};
	});

	return (
		<Animated.View
			style={[
				{
					width: EFFECTIVE_WIDTH,
					minWidth: MIN_SCREEN_WIDTH,
					flex: 1,
					alignItems: "center",
					justifyContent: "center",
					padding: 16,
				},
				animatedStyle,
			]}
		>
			<View className="w-full px-8 items-center">
				<View className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-8">
					<Image
						source={item.image}
						className="w-full h-full mb-8"
						contentFit="contain"
					/>
				</View>
				<Text className="text-2xl font-bold mb-4 text-center text-gray-800">
					{item.title}
				</Text>
				<Text className="text-center text-gray-600 text-lg">
					{item.description}
				</Text>
			</View>
		</Animated.View>
	);
};

interface PaginationProps {
	slides: SlideItem[];
	currentIndex: number;
}

const PaginationDot = ({ isActive }: { isActive: boolean }) => {
	const animatedStyles = useAnimatedStyle(() => {
		return {
			width: withSpring(isActive ? 24 : 8, {
				mass: 1,
				damping: 15,
				stiffness: 100,
			}),
			backgroundColor: withSpring(isActive ? "#3B82F6" : "#D1D5DB", {
				mass: 1,
				damping: 15,
				stiffness: 100,
			}),
		};
	});

	return (
		<Animated.View
			style={[
				{
					height: 8,
					borderRadius: 4,
					marginHorizontal: 4,
				},
				animatedStyles,
			]}
		/>
	);
};

const Pagination = ({ slides, currentIndex }: PaginationProps) => {
	return (
		<View className="flex-row mb-8">
			{slides.map((_, index) => (
				<PaginationDot key={index} isActive={currentIndex === index} />
			))}
		</View>
	);
};

export default function OnboardingScreen() {
	const scrollRef = useRef<Animated.ScrollView>(null);
	const [currentIndex, setCurrentIndex] = useState(0);
	const translateX = useSharedValue(0);

	const scrollHandler = useAnimatedScrollHandler({
		onScroll: (event) => {
			translateX.value = event.contentOffset.x;
			const index = Math.round(event.contentOffset.x / EFFECTIVE_WIDTH);
			if (index !== currentIndex) {
				runOnJS(setCurrentIndex)(index);
			}
		},
	});

	const completeOnboarding = useCallback(async () => {
		try {
			// First save the onboarding state
			await AsyncStorage.setItem(ONBOARDING_KEY, "true");
			// Add a small delay to ensure the state is saved
			await new Promise((resolve) => setTimeout(resolve, 100));
			// Then navigate
			router.replace("/auth/login");
		} catch (error) {
			console.error("Error saving onboarding state:", error);
		}
	}, []);

	const scrollToIndex = useCallback((index: number) => {
		scrollRef.current?.scrollTo({
			x: index * EFFECTIVE_WIDTH,
			animated: true,
		});
		setCurrentIndex(index);
	}, []);

	const handleNext = useCallback(() => {
		if (currentIndex === slides.length - 1) {
			completeOnboarding();
		} else {
			scrollToIndex(currentIndex + 1);
		}
	}, [currentIndex, completeOnboarding, scrollToIndex]);

	return (
		<View className="flex-1 bg-white">
			<Animated.ScrollView
				ref={scrollRef}
				horizontal
				pagingEnabled
				showsHorizontalScrollIndicator={false}
				onScroll={scrollHandler}
				scrollEventThrottle={16}
				style={{ flex: 1, width: EFFECTIVE_WIDTH }}
				contentContainerStyle={{
					width: EFFECTIVE_WIDTH * slides.length,
					flexGrow: 0,
				}}
				snapToInterval={EFFECTIVE_WIDTH}
				snapToAlignment="center"
				decelerationRate="fast"
			>
				{slides.map((item, index) => (
					<Slide
						key={item.id}
						item={item}
						translateX={translateX}
						index={index}
					/>
				))}
			</Animated.ScrollView>

			<View className="absolute bottom-12 left-0 right-0 items-center">
				<Pagination slides={slides} currentIndex={currentIndex} />
				<View className="flex-row w-full px-8 justify-between">
					<TouchableOpacity
						onPress={completeOnboarding}
						className="py-3 px-8"
					>
						<Text className="text-gray-500 font-semibold">
							Skip
						</Text>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={handleNext}
						className="bg-blue-500 py-3 px-8 rounded-full"
					>
						<Text className="text-white font-semibold">
							{currentIndex === slides.length - 1
								? "Get Started"
								: "Next"}
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
}
