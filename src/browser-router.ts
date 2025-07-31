import { createBrowserRouter } from "react-router";
import "./index.css";

export const browserRouter = createBrowserRouter([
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
