import { useLoaderData } from "react-router";
import { Modal } from "../components/Modal";
import { memoryRouter } from "./../memory-router";
import { createUser } from "../repositories/user.repository";

export async function loader() {
	return {
		name: "New User",
		email: "new@example.com",
	};
}

export async function action({ request }) {
	console.log("users new action called");
	const formData = await request.formData();
	const name = formData.get("name");
	const email = formData.get("email");
	const newUser = await createUser(name as string, email as string);
	return newUser;
}

export function UserNewRoute() {
	const { name, email } = useLoaderData<typeof loader>();
	const handleClose = () => {
		memoryRouter.navigate(-1);
	};

	return (
		<Modal isOpen={true}>
			<div>
				<h2>UserNewRoute</h2>
				<form method="post" action="/users/new">
					<h3 style={{ marginTop: 0 }}>New User</h3>
					<div style={{ marginBottom: "1rem" }}>
						<label style={{ display: "block", marginBottom: "0.5rem" }}>
							Name:
						</label>
						<input
							type="text"
							name="name"
							value={name}
							style={{ width: "100%", padding: "0.5rem" }}
						/>
					</div>
					<div style={{ marginBottom: "1rem" }}>
						<label style={{ display: "block", marginBottom: "0.5rem" }}>
							Email:
						</label>
						<input
							type="email"
							name="email"
							value={email}
							style={{ width: "100%", padding: "0.5rem" }}
						/>
					</div>
					<button type="submit" style={{ marginRight: "0.5rem" }}>
						Save
					</button>
					<button type="button" onClick={handleClose}>
						Cancel
					</button>
				</form>
			</div>
		</Modal>
	);
}
