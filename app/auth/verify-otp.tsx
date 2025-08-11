import { KeyboardAvoidingWrapper } from "@/components/KeyboardAvoidingWrapper";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
	ActivityIndicator,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";
import { authService } from "../../services/api/auth";

export default function VerifyOTPScreen() {
	const { phoneNumber } = useLocalSearchParams();
	const [otp, setOtp] = useState("");
	const [loading, setLoading] = useState(false);
	const [timer, setTimer] = useState(30);

	useEffect(() => {
		const interval = setInterval(() => {
			if (timer > 0) {
				setTimer((prev) => prev - 1);
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [timer]);

	const handleVerifyOTP = async () => {
		if (!otp || otp.length !== 6) {
			alert("Please enter a valid 6-digit OTP");
			return;
		}

		setLoading(true);
		try {
			const response = await authService.verifyOTP(
				phoneNumber as string,
				otp
			);
			if (response.success) {
				// Navigate to main app
				router.replace("/(tabs)");
			} else {
				alert("Invalid OTP. Please try again.");
			}
		} catch (error) {
			alert("Failed to verify OTP. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	const handleResendOTP = async () => {
		if (timer > 0) return;

		try {
			await authService.sendOTP(phoneNumber as string);
			setTimer(30);
			alert("OTP resent successfully!");
		} catch (error) {
			alert("Failed to resend OTP. Please try again.");
		}
	};

	return (
		<KeyboardAvoidingWrapper>
			<View style={styles.container}>
				<View style={styles.header}>
					<Text style={styles.title}>Verify OTP</Text>
					<Text style={styles.subtitle}>
						Enter the 6-digit code sent to {phoneNumber}
					</Text>
				</View>
				<View style={styles.inputContainer}>
					<TextInput
						style={styles.input}
						placeholder="Enter 6-digit OTP"
						keyboardType="number-pad"
						value={otp}
						onChangeText={setOtp}
						maxLength={6}
					/>

					<TouchableOpacity
						style={[
							styles.button,
							loading && styles.buttonDisabled,
						]}
						onPress={handleVerifyOTP}
						disabled={loading}
					>
						{loading ? (
							<ActivityIndicator color="#fff" />
						) : (
							<Text style={styles.buttonText}>Verify OTP</Text>
						)}
					</TouchableOpacity>
				</View>
				<View style={styles.resendContainer}>
					<TouchableOpacity
						onPress={handleResendOTP}
						disabled={timer > 0}
					>
						<Text
							style={[
								styles.resendText,
								timer > 0 && styles.resendTextDisabled,
							]}
						>
							Resend OTP {timer > 0 ? `(${timer}s)` : ""}
						</Text>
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
		marginTop: 60,
		marginBottom: 40,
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
	},
	inputContainer: {
		marginBottom: 20,
	},
	input: {
		borderWidth: 1,
		borderColor: "#ddd",
		borderRadius: 8,
		padding: 15,
		fontSize: 16,
		backgroundColor: "#f8f8f8",
		marginBottom: 15,
		textAlign: "center",
		letterSpacing: 2,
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
	resendContainer: {
		alignItems: "center",
		marginTop: 20,
	},
	resendText: {
		fontSize: 16,
		color: "#4CAF50",
		fontWeight: "600",
	},
	resendTextDisabled: {
		color: "#999",
	},
});
