import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./index.css";
import { memoryRouter } from "./memory-router";
import { browserRouter } from "./browser-router";

// biome-ignore lint/style/noNonNullAssertion: <explanation>
createRoot(document.getElementById("browser-root")!).render(
	<StrictMode>
		<RouterProvider router={browserRouter} />
	</StrictMode>,
);

// biome-ignore lint/style/noNonNullAssertion: <explanation>
createRoot(document.getElementById("memory-root")!).render(
	<StrictMode>
		<RouterProvider router={memoryRouter} />
	</StrictMode>,
);
