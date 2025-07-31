import { useLoaderData, type LoaderFunction } from "react-router";
import { getUserById } from "../repositories/user.repository";

interface UserDetail {
	id: number;
	name: string;
}

export const loader: LoaderFunction = async ({ params }) => {
	const userId = parseInt(params.userId as string);
	const user = await getUserById(userId);

	if (!user) {
		throw new Response("User not found", { status: 404 });
	}
	return user;
};

export function Component() {
	const user = useLoaderData<UserDetail>();

	return (
		<div>
			<h2>User Detail</h2>
			<div>{JSON.stringify(user, null, 2)}</div>
		</div>
	);
}
