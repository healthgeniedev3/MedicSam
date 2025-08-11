import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

const ONBOARDING_KEY = "@onboarding_complete";
const AUTH_TOKEN_KEY = "@auth_token";

export default function App() {
	type Route = "/(onboarding)" | "/auth/login" | "/(tabs)";
	const [initialRoute, setInitialRoute] = useState<Route | null>(null);

	useEffect(() => {
		checkInitialRoute();
	}, []);

	const checkInitialRoute = async () => {
		try {
			// Check if user has completed onboarding
			// const onboardingComplete = await AsyncStorage.getItem(ONBOARDING_KEY);
			const onboardingComplete = null;
			// Check if user is authenticated
			const authToken = await AsyncStorage.getItem(AUTH_TOKEN_KEY);

			if (!onboardingComplete) {
				setInitialRoute("/(onboarding)");
			} else if (!authToken) {
				setInitialRoute("/auth/login");
			} else {
				setInitialRoute("/(tabs)");
			}
		} catch (error) {
			console.error("Error checking initial route:", error);
			setInitialRoute("/(onboarding)");
		}
	};

	// Show loading spinner while checking route
	if (initialRoute === null) {
		return (
			<View
				style={{
					flex: 1,
					justifyContent: "center",
					alignItems: "center",
				}}
			>
				<ActivityIndicator size="large" color="#4CAF50" />
			</View>
		);
	}

	return <Redirect href={initialRoute} />;
}
