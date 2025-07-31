import {
	useLoaderData,
	Form,
	type LoaderFunction,
	type ActionFunctionArgs,
} from "react-router";
import {
	getGroupById,
	updateGroup,
	type Group,
} from "@/repositories/group.repository";
import { memoryRouter } from "@/memory-router";
// import { browserRouter } from "@/browser-router";
import { Modal } from "@/components/Modal";

export const loader: LoaderFunction = async ({ params }) => {
	const groupId = parseInt(params.groupId as string);
	const group = await getGroupById(groupId);

	if (!group) {
		throw new Response("Group not found", { status: 404 });
	}
	return group;
};

export async function action({ request, params }: ActionFunctionArgs) {
	const groupId = parseInt(params.groupId as string);
	console.log("users new action called");
	const formData = await request.formData();
	const name = formData.get("name");
	const newGroup = await updateGroup(groupId, name as string);
	if (!newGroup) {
		throw new Response("Failed to update group", { status: 500 });
	}
	if (newGroup) {
		memoryRouter.revalidate();
		memoryRouter.navigate(-1);
	}
	return newGroup;
}

export default function SettingsGroupIndexRoute() {
	const group = useLoaderData<Group>();

	return (
		<Modal isOpen={true} onClose={() => memoryRouter.navigate(-1)}>
			<div style={{ display: "flex", gap: "2rem" }}>
				<div>
					<h2>Group編集</h2>

					<Form method="post">
						<div style={{ marginBottom: "1rem" }}>
							<label
								htmlFor="name"
								style={{ display: "block", marginBottom: "0.5rem" }}
							>
								Name:
							</label>
							<input
								type="text"
								name="name"
								defaultValue={group.name}
								style={{ width: "100%", padding: "0.5rem" }}
							/>
						</div>
						<button type="submit" style={{ padding: "0.5rem 1rem" }}>
							更新
						</button>
					</Form>
				</div>
			</div>
		</Modal>
	);
}
