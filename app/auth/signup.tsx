import { router } from "expo-router";
import React, { useState } from "react";
import {
	ActivityIndicator,
	Image,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import { authService } from "../../services/api/auth";

export default function SignUpScreen() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phoneNumber: "",
	});
	const [loading, setLoading] = useState(false);

	const handleSignUp = async () => {
		// Basic validation
		if (!formData.name || !formData.email || !formData.phoneNumber) {
			alert("Please fill in all fields");
			return;
		}

		if (!formData.email.includes("@")) {
			alert("Please enter a valid email address");
			return;
		}

		if (formData.phoneNumber.length < 10) {
			alert("Please enter a valid phone number");
			return;
		}

		setLoading(true);
		try {
			const response = await authService.signUp(formData);
			if (response.success) {
				// After successful signup, send OTP for verification
				await authService.sendOTP(formData.phoneNumber);
				router.push({
					pathname: "/auth/verify-otp",
					params: { phoneNumber: formData.phoneNumber },
				});
			}
		} catch (error) {
			alert("Failed to sign up. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<ScrollView
			style={styles.container}
			showsVerticalScrollIndicator={false}
		>
			<View style={styles.header}>
				<Image
					source={require("../../assets/images/icon.png")}
					style={styles.logo}
					resizeMode="contain"
				/>
				<Text style={styles.title}>Create Account</Text>
				<Text style={styles.subtitle}>
					Join MedicSam for hassle-free medicine delivery
				</Text>
			</View>

			<View style={styles.form}>
				<View style={styles.inputContainer}>
					<Text style={styles.label}>Full Name</Text>
					<TextInput
						style={styles.input}
						placeholder="Enter your full name"
						value={formData.name}
						onChangeText={(text) =>
							setFormData((prev) => ({ ...prev, name: text }))
						}
					/>
				</View>

				<View style={styles.inputContainer}>
					<Text style={styles.label}>Email Address</Text>
					<TextInput
						style={styles.input}
						placeholder="Enter your email"
						keyboardType="email-address"
						autoCapitalize="none"
						value={formData.email}
						onChangeText={(text) =>
							setFormData((prev) => ({ ...prev, email: text }))
						}
					/>
				</View>

				<View style={styles.inputContainer}>
					<Text style={styles.label}>Mobile Number</Text>
					<TextInput
						style={styles.input}
						placeholder="Enter your mobile number"
						keyboardType="phone-pad"
						value={formData.phoneNumber}
						onChangeText={(text) =>
							setFormData((prev) => ({
								...prev,
								phoneNumber: text,
							}))
						}
						maxLength={10}
					/>
				</View>

				<TouchableOpacity
					style={[styles.button, loading && styles.buttonDisabled]}
					onPress={handleSignUp}
					disabled={loading}
				>
					{loading ? (
						<ActivityIndicator color="#fff" />
					) : (
						<Text style={styles.buttonText}>Sign Up</Text>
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
				<Text style={styles.footerText}>Already have an account?</Text>
				<TouchableOpacity onPress={() => router.push("/auth/login")}>
					<Text style={styles.loginText}>Login</Text>
				</TouchableOpacity>
			</View>
			<View style={{ height: 20 }} />
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
	},
	header: {
		alignItems: "center",
		marginTop: 60,
		marginBottom: 40,
		paddingHorizontal: 20,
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
	form: {
		padding: 20,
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
	},
	button: {
		backgroundColor: "#4CAF50",
		padding: 15,
		borderRadius: 8,
		alignItems: "center",
		marginTop: 10,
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
		paddingHorizontal: 20,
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
		paddingHorizontal: 20,
		gap: 15,
		marginBottom: 20,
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
		paddingVertical: 20,
	},
	footerText: {
		fontSize: 16,
		color: "#666",
	},
	loginText: {
		fontSize: 16,
		color: "#4CAF50",
		fontWeight: "600",
		marginLeft: 5,
	},
});
