import { router } from "expo-router";
import React, { useState } from "react";
import {
	ActivityIndicator,
	Image,
	Keyboard,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import { KeyboardAvoidingWrapper } from "../../components/KeyboardAvoidingWrapper";
import { authService } from "../../services/api/auth";

export default function LoginScreen() {
	const [phoneNumber, setPhoneNumber] = useState("");
	const [loading, setLoading] = useState(false);

	const handleSendOTP = async () => {
		if (!phoneNumber || phoneNumber.length < 10) {
			// Add proper validation later
			alert("Please enter a valid phone number");
			return;
		}

		Keyboard.dismiss();
		setLoading(true);
		try {
			const response = await authService.sendOTP(phoneNumber);
			if (response.success) {
				router.push({
					pathname: "/auth/verify-otp",
					params: { phoneNumber },
				});
			}
		} catch (error) {
			alert("Failed to send OTP. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<KeyboardAvoidingWrapper>
			<View style={styles.container}>
				<View style={styles.header}>
					<Image
						source={require("../../assets/images/icon.png")}
						style={styles.logo}
						resizeMode="contain"
					/>
					<Text style={styles.title}>Welcome to MedicSam</Text>
					<Text style={styles.subtitle}>
						Your trusted medicine delivery partner
					</Text>
				</View>

				<View style={styles.inputContainer}>
					<Text style={styles.label}>Mobile Number</Text>
					<TextInput
						style={styles.input}
						placeholder="Enter your mobile number"
						keyboardType="phone-pad"
						value={phoneNumber}
						onChangeText={setPhoneNumber}
						maxLength={10}
					/>

					<TouchableOpacity
						style={[
							styles.button,
							loading && styles.buttonDisabled,
						]}
						onPress={handleSendOTP}
						disabled={loading}
					>
						{loading ? (
							<ActivityIndicator color="#fff" />
						) : (
							<Text style={styles.buttonText}>Continue</Text>
						)}
					</TouchableOpacity>
				</View>

				<View style={styles.divider}>
					<View style={styles.line} />
					<Text style={styles.orText}>OR</Text>
					<View style={styles.line} />
				</View>

				<View style={styles.socialContainer}>
					<TouchableOpacity style={styles.socialButton}>
						<Image
							source={{
								uri: "https://img.icons8.com/color/48/000000/google-logo.png",
							}}
							style={styles.socialIcon}
						/>
						<Text style={styles.socialButtonText}>
							Continue with Google
						</Text>
					</TouchableOpacity>

					<TouchableOpacity style={styles.socialButton}>
						<Image
							source={{
								uri: "https://img.icons8.com/color/48/000000/facebook-new.png",
							}}
							style={styles.socialIcon}
						/>
						<Text style={styles.socialButtonText}>
							Continue with Facebook
						</Text>
					</TouchableOpacity>
				</View>

				<View style={styles.footer}>
					<Text style={styles.footerText}>
						Don't have an account?
					</Text>
					<TouchableOpacity
						onPress={() => router.push("/auth/signup")}
					>
						<Text style={styles.signUpText}>Sign Up</Text>
					</TouchableOpacity>
				</View>
			</View>
		</KeyboardAvoidingWrapper>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 20,
		backgroundColor: "#fff",
	},
	header: {
		alignItems: "center",
		marginTop: 60,
		marginBottom: 40,
	},
	logo: {
		width: 100,
		height: 100,
		marginBottom: 30,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		color: "#333",
		marginBottom: 8,
	},
	subtitle: {
		fontSize: 16,
		color: "#666",
		textAlign: "center",
	},
	inputContainer: {
		marginBottom: 20,
	},
	label: {
		fontSize: 16,
		fontWeight: "600",
		color: "#333",
		marginBottom: 8,
	},
	input: {
		borderWidth: 1,
		borderColor: "#ddd",
		borderRadius: 8,
		padding: 15,
		fontSize: 16,
		backgroundColor: "#f8f8f8",
		marginBottom: 15,
	},
	button: {
		backgroundColor: "#4CAF50",
		padding: 15,
		borderRadius: 8,
		alignItems: "center",
	},
	buttonDisabled: {
		opacity: 0.7,
	},
	buttonText: {
		color: "#fff",
		fontSize: 16,
		fontWeight: "600",
	},
	divider: {
		flexDirection: "row",
		alignItems: "center",
		marginVertical: 20,
	},
	line: {
		flex: 1,
		height: 1,
		backgroundColor: "#ddd",
	},
	orText: {
		marginHorizontal: 10,
		color: "#666",
	},
	socialContainer: {
		gap: 15,
	},
	socialButton: {
		flexDirection: "row",
		alignItems: "center",
		padding: 12,
		borderWidth: 1,
		borderColor: "#ddd",
		borderRadius: 8,
		backgroundColor: "#fff",
	},
	socialIcon: {
		width: 24,
		height: 24,
		marginRight: 10,
	},
	socialButtonText: {
		fontSize: 16,
		color: "#333",
	},
	footer: {
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
		marginTop: "auto",
		paddingVertical: 20,
		marginBottom: 20, // Add extra bottom margin
	},
	footerText: {
		fontSize: 16,
		color: "#666",
	},
	signUpText: {
		fontSize: 16,
		color: "#4CAF50",
		fontWeight: "600",
		marginLeft: 5,
	},
});
