import { Tabs } from "expo-router";

import Ionicons from "@expo/vector-icons/Ionicons";
import { Text, View } from "react-native";

const ACTIVE = "#ffe602";
const INACTIVE = "#9ca3af"; // tailwind gray-400

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				headerBackground: () => (
					<View className="flex-1 bg-slate-900" />
				),
				tabBarBackground: () => (
					<View className="flex-1 bg-slate-900" />
				),

				headerShadowVisible: false,
				headerTintColor: "#fff",
				// tabBarActiveTintColor: "#ffe602", // Tailwind's yellow-400
				// tabBarActiveTintColor: ACTIVE,
				// tabBarInactiveTintColor: INACTIVE,
				tabBarStyle: {
					// Keep these object styles for layout/shadow tweaks if needed
					borderTopWidth: 1,
					elevation: 1,
				},
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Home",
					// Per-screen tints (Android respects these best)
					tabBarActiveTintColor: ACTIVE,
					tabBarInactiveTintColor: INACTIVE,
					tabBarIcon: ({ focused }) => (
						<Ionicons
							name={focused ? "home-sharp" : "home-outline"}
							size={24}
							color={focused ? ACTIVE : INACTIVE}
						/>
					),
					tabBarLabel: ({ focused }) => (
						<Text
							style={{
								color: focused ? ACTIVE : INACTIVE,
								fontSize: 12,
							}}
						>
							Home
						</Text>
					),
				}}
			/>
			<Tabs.Screen
				name="about"
				options={{
					title: "About",
					// Per-screen tints (Android respects these best)
					tabBarActiveTintColor: ACTIVE,
					tabBarInactiveTintColor: INACTIVE,
					tabBarIcon: ({ color, focused }) => (
						<Ionicons
							name={
								focused
									? "information-circle"
									: "information-circle-outline"
							}
							size={24}
							color={focused ? ACTIVE : INACTIVE}
						/>
					),
					tabBarLabel: ({ focused }) => (
						<Text
							style={{
								color: focused ? ACTIVE : INACTIVE,
								fontSize: 12,
							}}
						>
							About
						</Text>
					),
				}}
			/>
		</Tabs>
	);
}
