import { useLoaderData, type LoaderFunction } from "react-router";
import { users } from "./users";

interface UserDetail {
	id: number;
	name: string;
}

export const loader: LoaderFunction = async ({ params }) => {
	await new Promise((resolve) => setTimeout(resolve, 400));
	const userId = parseInt(params.userId || "0", 10);
	const user = users.find((user) => user.id === userId);

	if (!user) {
		throw new Response("User not found", { status: 404 });
	}
	return user;
};

export function Component() {
	const user = useLoaderData<UserDetail>();

	return (
		<div>
			<h3>{JSON.stringify(user, null, 2)}</h3>
		</div>
	);
}
