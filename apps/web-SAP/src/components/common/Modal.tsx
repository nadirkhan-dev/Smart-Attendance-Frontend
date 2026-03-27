import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	title: string;
	icon?: ReactNode;
	children: ReactNode;
	footer?: ReactNode;
	size?: "sm" | "md" | "lg";
	showHeader?: boolean;
	showHeaderBorder?: boolean;
	headerClassName?: string;
	bodyClassName?: string;
	footerClassName?: string;
}

export default function Modal({
	isOpen,
	onClose,
	title,
	icon,
	children,
	footer,
	size = "md",
	showHeader = true,
	showHeaderBorder = true,
	headerClassName = "",
	bodyClassName = "",
	footerClassName = "",
}: ModalProps) {
	useEffect(() => {
		if (!isOpen) return;
		const handler = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [isOpen, onClose]);

	useEffect(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	if (!isOpen) return null;

	const sizeClass = {
		sm: "max-w-md",
		md: "max-w-lg",
		lg: "max-w-2xl",
	}[size];

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center p-4"
			role="dialog"
			aria-modal="true"
		>
			<div
				className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
				onClick={onClose}
			/>
			<div
				className={`relative bg-white rounded-2xl shadow-xl w-full ${sizeClass} border border-gray-200 animate-[fadeSlideDown_.25s_ease-out] max-h-[90vh] overflow-hidden flex flex-col`}
				onClick={(event) => event.stopPropagation()}
			>
				{showHeader && (
					<div
						className={`flex items-center justify-between p-6 ${
							showHeaderBorder ? "border-b border-gray-100" : ""
						} ${headerClassName}`}
					>
						<div className="flex items-center gap-3">
							{icon && (
								<div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
									{icon}
								</div>
							)}
							<h2 className="text-lg font-semibold text-gray-900">{title}</h2>
						</div>
						<button
							onClick={onClose}
							className="p-1 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
							aria-label="Close"
							type="button"
						>
							<X className="w-5 h-5 text-gray-500" />
						</button>
					</div>
				)}
				<div className={`p-6 overflow-y-auto ${bodyClassName}`}>{children}</div>
				{footer && (
					<div className={`p-6 border-t border-gray-100 ${footerClassName}`}>
						{footer}
					</div>
				)}
			</div>
		</div>
	);
}
