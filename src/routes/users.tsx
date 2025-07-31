import { Outlet, Link, useLoaderData } from "react-router";
import { useState } from "react";
import { getAllUsers, type User } from "../repositories/user.repository";
import { memoryRouter } from "./../memory-router";

export async function loader(): Promise<User[]> {
	return await getAllUsers();
}

export function Component() {
	const users = useLoaderData<User[]>();
	const [searchTerm, setSearchTerm] = useState("");

	const filteredUsers = users.filter((user) =>
		user.name.toLowerCase().includes(searchTerm.toLowerCase())
	);

	return (
		<div className="list-container">
			<h2>ユーザー一覧</h2>

			<div className="list-actions">
				<input
					type="text"
					placeholder="ユーザーを検索..."
					className="search-input"
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
				/>
				<button
					type="button"
					className="create-button"
					onClick={() => memoryRouter.navigate("/users/new")}
				>
					新規ユーザー作成
				</button>
			</div>

			<ul className="item-list">
				{filteredUsers.map((user) => (
					<li key={user.id}>
						<Link to={`/users/${user.id}`}>{user.name}</Link>
					</li>
				))}
			</ul>

			<Outlet />
		</div>
	);
}
