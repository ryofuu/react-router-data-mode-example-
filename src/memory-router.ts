import { createMemoryRouter } from "react-router";
import * as UserNewRoute from "./routes/user-new";
import * as SettingsRoute from "@/routes/settings";
import * as GroupIndexRoute from "./routes/settings/groups";
import * as GroupEditRoute from "./routes/settings/groups.$id.edit";

export const memoryRouter = createMemoryRouter([
	{
		path: "/",
		element: null,
	},
	{
		path: "/users/new",
		Component: UserNewRoute.default,
		lazy: async () => {
			return {
				action: UserNewRoute.clientAction,
			};
		},
	},
	{
		path: "/settings",
		Component: SettingsRoute.default,
		children: [
			{
				path: "groups",
				Component: GroupIndexRoute.default,
				lazy: async () => {
					return {
						loader: GroupIndexRoute.clientLoader,
					};
				},
				children: [
					{
						path: ":groupId/edit",
						Component: GroupEditRoute.default,
						lazy: async () => {
							return {
								loader: GroupEditRoute.clientLoader,
								action: GroupEditRoute.clientAction,
							};
						},
					},
				],
			},
		],
	},
]);

memoryRouter.subscribe((state) => {
	console.log("Memory Router State Changed:", state);
});
