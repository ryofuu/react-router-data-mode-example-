import { Outlet } from "react-router";
import { memoryRouter } from "@/memory-router";
import { browserRouter } from "@/browser-router";

export function Component() {
	return (
		<div className="app-container">
			<header className="header">
				<nav className="nav">
					<button
						type="button"
						onClick={() => browserRouter.navigate("/users")}
					>
						ユーザー一覧
					</button>
					<button
						type="button"
						onClick={() => memoryRouter.navigate("/settings/groups")}
					>
						グループ設定
					</button>
				</nav>
			</header>

			<main>
				<Outlet />
			</main>
		</div>
	);
}
