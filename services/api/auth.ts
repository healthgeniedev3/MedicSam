import { dataService } from "../data";

interface AuthResponse {
	success: boolean;
	message: string;
	data?: any;
}

const MOCK_OTP = "123456";

export const authService = {
	// Simulate sending OTP
	sendOTP: async (phoneNumber: string): Promise<AuthResponse> => {
		// Check if user exists
		const user = await dataService.getUserByPhone(phoneNumber);

		// Simulate API delay
		await new Promise((resolve) => setTimeout(resolve, 3000));

		if (!user) {
			return {
				success: false,
				message: "User not found. Please sign up first.",
			};
		}

		return {
			success: true,
			message: "OTP sent successfully",
		};
	},

	// Verify OTP
	verifyOTP: async (
		phoneNumber: string,
		otp: string
	): Promise<AuthResponse> => {
		// Check if user exists
		const user = await dataService.getUserByPhone(phoneNumber);

		// Simulate API delay
		await new Promise((resolve) => setTimeout(resolve, 1500));

		if (!user) {
			return {
				success: false,
				message: "User not found",
			};
		}

		if (otp === MOCK_OTP) {
			return {
				success: true,
				message: "OTP verified successfully",
				data: {
					token: "mock-auth-token",
					user: {
						id: user.id,
						name: user.name,
						email: user.email,
						phoneNumber: user.phoneNumber,
					},
				},
			};
		}

		return {
			success: false,
			message: "Invalid OTP",
		};
	},

	// Sign up user
	signUp: async (userData: {
		name: string;
		email: string;
		phoneNumber: string;
	}): Promise<AuthResponse> => {
		try {
			// Check if user already exists
			const existingUser = await dataService.getUserByPhone(
				userData.phoneNumber
			);

			if (existingUser) {
				return {
					success: false,
					message: "User with this phone number already exists",
				};
			}

			// Simulate API delay
			await new Promise((resolve) => setTimeout(resolve, 2000));

			// Create new user
			const newUser = await dataService.createUser(userData);

			return {
				success: true,
				message: "User registered successfully",
				data: {
					token: "mock-auth-token",
					user: newUser,
				},
			};
		} catch (error) {
			return {
				success: false,
				message: "Failed to create user",
			};
		}
	},
};
