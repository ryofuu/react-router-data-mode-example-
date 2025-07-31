// import { Outlet, Link, useLoaderData } from "react-router";
import { createPortal } from "react-dom";

export async function loader() {}

export function UserNewRoute() {
	// const users = useLoaderData<User[]>();

    return <div>UserNewRoute</div>
	// return createPortal(
	// 	<div style={{ display: "flex", gap: "2rem" }}>
	// 		<div>
	// 			<h2>User New</h2>
	// 		</div>
	// 	</div>,
	// 	document.getElementById("modal-root")!,
	// );
}
