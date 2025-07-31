import { createBrowserRouter } from "react-router";
import "./index.css";

export const browserRouter = createBrowserRouter([
	{
		path: "/",
		lazy: () => import("./routes/root"),
		children: [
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
