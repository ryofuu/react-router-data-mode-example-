import {
	useLoaderData,
	Form,
	type ActionFunctionArgs,
	type LoaderFunctionArgs,
} from "react-router";
import {
	getGroupById,
	updateGroup,
	type Group,
} from "@/repositories/group.repository";
import { memoryRouter } from "@/memory-router";
// import { browserRouter } from "@/browser-router";
import { Modal } from "@/components/Modal";

export async function clientLoader({
	params,
}: LoaderFunctionArgs): Promise<Group> {
	const groupId = parseInt(params.groupId as string);
	const group = await getGroupById(groupId);

	if (!group) {
		throw new Response("Group not found", { status: 404 });
	}
	return group;
}

export async function clientAction({ request, params }: ActionFunctionArgs) {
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

export default function SettingsGroupEditRoute() {
	const group = useLoaderData<Group>();
	const handleClose = () => {
		memoryRouter.navigate(-1);
	};

	return (
		<Modal isOpen={true} onClose={handleClose}>
			<div className="modal-header">
				<h3>グループ編集</h3>
				<button type="button" className="modal-close" onClick={handleClose}>
					×
				</button>
			</div>
			<div className="modal-body">
				<Form method="post" className="form">
					<div className="form-group">
						<label htmlFor="name">グループ名</label>
						<input
							type="text"
							name="name"
							id="name"
							defaultValue={group.name}
							required
						/>
					</div>

					<div className="form-actions">
						<button
							type="button"
							onClick={handleClose}
							className="button-cancel"
						>
							キャンセル
						</button>
						<button type="submit" className="button-submit">
							更新
						</button>
					</div>
				</Form>
			</div>
		</Modal>
	);
}
