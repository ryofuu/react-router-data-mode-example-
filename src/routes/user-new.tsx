import { useLoaderData, Form } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { Modal } from "../components/Modal";
import { memoryRouter } from "./../memory-router";
import { createUser } from "../repositories/user.repository";
import { browserRouter } from "../browser-router";

export async function loader() {
	return {
		name: "New User",
		email: "new@example.com",
	};
}

export async function action({ request }: ActionFunctionArgs) {
	console.log("users new action called");
	const formData = await request.formData();
	const name = formData.get("name");
	const email = formData.get("email");
	const newUser = await createUser(name as string, email as string);
	if (!newUser) {
		throw new Response("Failed to create user", { status: 500 });
	}
	if (newUser) {
		browserRouter.revalidate();
		memoryRouter.navigate(-1);
	}
	return newUser;
}

export function UserNewRoute() {
	const { name, email } = useLoaderData<typeof loader>();
	const handleClose = () => {
		memoryRouter.navigate(-1);
	};

	return (
		<Modal isOpen={true} onClose={handleClose}>
			<div className="modal-header">
				<h3>新規ユーザー作成</h3>
				<button type="button" className="modal-close" onClick={handleClose}>
					×
				</button>
			</div>
			<div className="modal-body">
				<Form method="post" className="form">
					<div className="form-group">
						<label htmlFor="name">名前</label>
						<input
							type="text"
							name="name"
							id="name"
							defaultValue={name}
							required
						/>
					</div>
					
					<div className="form-group">
						<label htmlFor="email">メールアドレス</label>
						<input
							type="email"
							name="email"
							id="email"
							defaultValue={email}
							required
						/>
					</div>
					
					<div className="form-actions">
						<button type="button" onClick={handleClose} className="button-cancel">
							キャンセル
						</button>
						<button type="submit" className="button-submit">
							保存
						</button>
					</div>
				</Form>
			</div>
		</Modal>
	);
}
