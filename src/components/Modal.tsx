import { createPortal } from "react-dom";
import type { ReactNode } from "react";

interface ModalProps {
	isOpen: boolean;
	onClose?: () => void;
	children: ReactNode;
}

export function Modal({ isOpen, onClose, children }: ModalProps) {
	if (!isOpen) return null;

	return createPortal(
		<div
			style={{
				position: "fixed",
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				backgroundColor: "rgba(0, 0, 0, 0.5)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				zIndex: 1000,
			}}
			onClick={onClose}
		>
			<div
				style={{
					backgroundColor: "white",
					padding: "2rem",
					borderRadius: "8px",
					boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
					minWidth: "300px",
				}}
				onClick={(e) => e.stopPropagation()}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
}
