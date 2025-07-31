import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
	createBrowserRouter,
	RouterProvider,
	createMemoryRouter,
} from "react-router";
import "./index.css";
import { UserNewRoute, loader } from "./routes/user-new";
import { createPortal } from "react-dom";

const router = createBrowserRouter([
	{
		path: "/",
		lazy: () => import("./routes/root"),
		children: [
			{
				index: true,
				lazy: () => import("./routes/home"),
			},
			{
				path: "users",
				lazy: () => import("./routes/users"),
				children: [
					{
						path: ":userId",
						lazy: () => import("./routes/user-detail"),
					},
				],
			},
		],
	},
]);

export const memoryRouter = createMemoryRouter([
	{
		path: "/",
		element: null,
	},
	{
		path: "/users/new",
		// element: <div>New User</div>,
		// lazy: () => import("./routes/user-new"),
		Component: UserNewRoute,
		loader,
	},
]);

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);

createRoot(document.getElementById("modal-root")!).render(
	<StrictMode>
		<RouterProvider router={memoryRouter} />
	</StrictMode>,
);
