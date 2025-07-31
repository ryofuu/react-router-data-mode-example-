import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./index.css";
import { memoryRouter } from "./memory-router";
import { browserRouter } from "./browser-router";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RouterProvider router={browserRouter} />
	</StrictMode>,
);

createRoot(document.getElementById("modal-root")!).render(
	<StrictMode>
		<RouterProvider router={memoryRouter} />
	</StrictMode>,
);
