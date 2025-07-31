import { createMemoryRouter } from "react-router";
import { UserNewRoute, loader, action } from "./routes/user-new";
import * as SettingsRoute from "@/routes/settings";
import * as GroupIndexRoute from "./routes/settings/groups";
import * as GroupEditRoute from "./routes/settings/groups.$id";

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
	{
		path: "/settings",
		Component: SettingsRoute.default,
		children: [
			{
				path: "groups",
				Component: GroupIndexRoute.default,
				loader: GroupIndexRoute.loader,
				children: [
					{
						path: ":groupId/edit",
						Component: GroupEditRoute.default,
						loader: GroupEditRoute.loader,
						action: GroupEditRoute.action,
					},
				],
			},
		],
	},
]);

memoryRouter.subscribe((state) => {
	console.log("Memory Router State Changed:", state);
});
