const users = [
	{ id: 1, name: "Alice Johnson", email: "alice@example.com" },
	{ id: 2, name: "Bob Smith", email: "bob@example.com" },
	{ id: 3, name: "Carol Williams", email: "carol@example.com" },
];

export interface User {
	id: number;
	name: string;
	email: string;
}

export async function createUser(name: string, email: string): Promise<User> {
	// Simulate a delay for the sake of example
	await new Promise((resolve) => setTimeout(resolve, 300));

	const newUser: User = {
		id: users.length + 1,
		name,
		email,
	};

	users.push(newUser);
	return newUser;
}

export async function getAllUsers(): Promise<User[]> {
	// Simulate a delay for the sake of example
	await new Promise((resolve) => setTimeout(resolve, 300));
	return users;
}

export async function getUserById(id: number): Promise<User | undefined> {
	// Simulate a delay for the sake of example
	await new Promise((resolve) => setTimeout(resolve, 300));
	return users.find((user) => user.id === id);
}
