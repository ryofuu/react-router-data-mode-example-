import { Outlet, Link, useLoaderData } from "react-router";
import { getAllUsers, type User } from "../repositories/user.repository";

export async function loader(): Promise<User[]> {
	return await getAllUsers();
}

export function Component() {
	const users = useLoaderData<User[]>();

	return (
		<div style={{ display: "flex", gap: "2rem" }}>
			<div>
				<h2>Users</h2>
				<ul>
					{users.map((user) => (
						<li key={user.id}>
							<Link to={`/users/${user.id}`}>{user.name}</Link>
						</li>
					))}
				</ul>
			</div>
			<div style={{ flex: 1 }}>
				<Outlet />
			</div>
		</div>
	);
}
