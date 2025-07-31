import { Outlet, useLoaderData } from "react-router";
import { getAllGroups, type Group } from "@/repositories/group.repository";
import { memoryRouter } from "@/memory-router";

export async function loader(): Promise<Group[]> {
	return await getAllGroups();
}

export default function SettingsGroupIndexRoute() {
	const groups = useLoaderData<Group[]>();

	return (
		<div className="list-container">
			<h2>グループ設定</h2>

			<button
				type="button"
				className="create-button"
				onClick={() => memoryRouter.navigate("/groups/new")}
			>
				新規グループ作成
			</button>

			<ul className="item-list">
				{groups.map((group) => (
					<li key={group.id}>
						<span>{group.name}</span>
						<button
							type="button"
							className="edit-button"
							onClick={() =>
								memoryRouter.navigate(`/settings/groups/${group.id}/edit`)
							}
						>
							編集
						</button>
					</li>
				))}
			</ul>

			<Outlet />
		</div>
	);
}
