import * as FileSystem from "expo-file-system";

interface User {
	id: string;
	name?: string;
	email?: string;
	phoneNumber: string;
	createdAt: string;
}

interface UsersData {
	users: User[];
}

class DataService {
	private dataPath: string;
	private initialized: boolean = false;

	constructor() {
		// Get the absolute path to the data directory in the app's documents directory
		this.dataPath = FileSystem.documentDirectory + "users.json";
	}

	private async initialize() {
		if (this.initialized) return;

		try {
			// Check if the file exists
			const fileInfo = await FileSystem.getInfoAsync(this.dataPath);

			if (!fileInfo.exists) {
				// If file doesn't exist, create it with initial empty data
				await FileSystem.writeAsStringAsync(
					this.dataPath,
					JSON.stringify({ users: [] })
				);
			}

			this.initialized = true;
		} catch (error) {
			console.error("Error initializing data service:", error);
			throw error;
		}
	}

	private async readData(): Promise<UsersData> {
		await this.initialize();

		try {
			const content = await FileSystem.readAsStringAsync(this.dataPath);
			return JSON.parse(content);
		} catch (error) {
			console.error("Error reading data:", error);
			throw error;
		}
	}

	private async writeData(data: UsersData): Promise<void> {
		await this.initialize();

		try {
			await FileSystem.writeAsStringAsync(
				this.dataPath,
				JSON.stringify(data, null, 2)
			);
		} catch (error) {
			console.error("Error writing data:", error);
			throw error;
		}
	}

	async createUser(userData: Omit<User, "id" | "createdAt">): Promise<User> {
		const data = await this.readData();

		// Create new user with generated ID
		const newUser: User = {
			...userData,
			id: Math.random().toString(36).substr(2, 9),
			createdAt: new Date().toISOString(),
		};

		// Add to users array
		data.users.push(newUser);

		// Save updated data
		await this.writeData(data);

		return newUser;
	}

	async getUserByPhone(phoneNumber: string): Promise<User | null> {
		const data = await this.readData();
		return (
			data.users.find((user) => user.phoneNumber === phoneNumber) || null
		);
	}

	async updateUser(
		id: string,
		updates: Partial<Omit<User, "id" | "createdAt">>
	): Promise<User | null> {
		const data = await this.readData();

		const userIndex = data.users.findIndex((user) => user.id === id);
		if (userIndex === -1) return null;

		// Update user data
		data.users[userIndex] = {
			...data.users[userIndex],
			...updates,
		};

		// Save updated data
		await this.writeData(data);

		return data.users[userIndex];
	}
}

export const dataService = new DataService();
