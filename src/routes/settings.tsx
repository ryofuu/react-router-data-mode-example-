import { Modal } from "@/components/Modal";
import { memoryRouter } from "@/memory-router";
import { Outlet } from "react-router";

export default function SettingsRoute() {
	const handleClose = () => {
		memoryRouter.navigate(-1);
	};

	return (
		<Modal isOpen={true} onClose={handleClose}>
			<div className="modal-header">
				<h3>設定</h3>
				<button type="button" className="modal-close" onClick={handleClose}>
					×
				</button>
			</div>
			<div className="modal-body">
				<Outlet />
			</div>
		</Modal>
	);
}
