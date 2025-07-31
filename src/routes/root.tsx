import { Outlet, Link } from "react-router";
import { memoryRouter } from "./../memory-router";

export function Component() {
	return (
		<div>
			<nav style={{ borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
				<Link to="/" style={{ marginRight: "1rem" }}>
					Home
				</Link>
				<Link to="/users" style={{ marginRight: "1rem" }}>
					Users
				</Link>
				<button onClick={() => memoryRouter.navigate("/users/new")}>
					New User
				</button>
			</nav>
			<main style={{ padding: "1rem" }}>
				<input type="text" />
				<Outlet />
			</main>
		</div>
	);
}
