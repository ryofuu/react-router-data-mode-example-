import { createMemoryRouter } from "react-router";
import { UserNewRoute, loader, action } from "./routes/user-new";

export const memoryRouter = createMemoryRouter([
	{
		path: "/",
		element: null,
	},
	{
		path: "/users/new",
		Component: UserNewRoute,
		loader,
		action,
	},
]);
