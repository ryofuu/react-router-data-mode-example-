import { useLoaderData } from "react-router";
import { createPortal } from "react-dom";

export async function loader() {
	return {
		name: "New User",
		email: "new@example.com",
	};
}

export function UserNewRoute() {
	// const users = useLoaderData<User[]>();
	const { name, email } = useLoaderData<typeof loader>();

	return (
		<div>
			<h2>UserNewRoute</h2>
			<form>
				<label>Name:</label>
				<input type="text" name="name" value={name} />
				<br />
				<label>Email:</label>
				<input type="email" name="email" value={email} />
				<button type="submit">Create User</button>
			</form>
		</div>
	);
	// return createPortal(
	// 	<div style={{ display: "flex", gap: "2rem" }}>
	// 		<div>
	// 			<h2>User New</h2>
	// 		</div>
	// 	</div>,
	// 	document.getElementById("modal-root")!,
	// );
}
