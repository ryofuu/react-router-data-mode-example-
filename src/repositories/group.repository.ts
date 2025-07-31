const groups = [
	{ id: 1, name: "Admins" },
	{ id: 2, name: "Editors" },
	{ id: 3, name: "Viewers" },
];

export interface Group {
	id: number;
	name: string;
}

export async function createGroup(name: string): Promise<Group> {
	// Simulate a delay for the sake of example
	await new Promise((resolve) => setTimeout(resolve, 300));

	const newGroup: Group = {
		id: groups.length + 1,
		name,
	};

	groups.push(newGroup);
	return newGroup;
}

export async function updateGroup(
	id: number,
	name: string,
): Promise<Group | undefined> {
	// Simulate a delay for the sake of example
	await new Promise((resolve) => setTimeout(resolve, 300));
	const group = groups.find((g) => g.id === id);
	if (group) {
		group.name = name;

		return group;
	}
	return undefined;
}

export async function getAllGroups(): Promise<Group[]> {
	await new Promise((resolve) => setTimeout(resolve, 300));
	return groups;
}

export async function getGroupById(id: number): Promise<Group | undefined> {
	await new Promise((resolve) => setTimeout(resolve, 300));
	return groups.find((group) => group.id === id);
}
