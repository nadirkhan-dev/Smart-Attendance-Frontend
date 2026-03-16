import { useEffect, useState } from "react";
import { format } from "date-fns";
import Button from "../../common/Button";
import type { HrRequest } from "../../../store/hr-dashboard/requests/hr-requests.type";

type Props = {
	request: HrRequest | null;
	isOpen: boolean;
	isSubmitting?: boolean;
	onClose: () => void;
	onApprove: (comment: string) => void;
	onReject: (comment: string) => void;
};

export default function HrRequestModal({
	request,
	isOpen,
	isSubmitting = false,
	onClose,
	onApprove,
	onReject,
}: Props) {
	const [comment, setComment] = useState("");

	useEffect(() => {
		if (isOpen) setComment("");
	}, [isOpen, request?.id]);

	useEffect(() => {
		const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [onClose]);

	const formatDate = (d?: string | null) => {
		if (!d) return "";
		const date = new Date(d);
		return isNaN(date.getTime()) ? "" : format(date, "dd MMM yyyy");
	};

	if (!isOpen || !request) return null;

	return (
		<div
			className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-3 sm:p-6"
			onClick={onClose}
		>
			<div
				onClick={(e) => e.stopPropagation()}
				className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-4 sm:p-6"
			>
				<h3 className="text-lg sm:text-xl font-semibold mb-1">
					{request.user.name}
				</h3>
				<p className="text-sm text-gray-500 mb-2">
					{request.user.email} • {request.type}
				</p>

				<p className="text-sm text-gray-600 mb-2">
					{formatDate(request.startDate)} {formatDate(request.endDate)}
				</p>

				<p className="text-sm mb-4 ">
					<b>Reason:</b> {request.reason}
				</p>

				<textarea
					placeholder="Message for employee..."
					value={comment}
					onChange={(e) => setComment(e.target.value)}
					className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none "
					rows={4}
				/>

				<div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
					<Button
						variant="secondary"
						onClick={onClose}
						disabled={isSubmitting}
						className="w-full sm:w-auto"
					>
						Cancel
					</Button>

					<Button
						variant="red"
						onClick={() => onReject(comment)}
						disabled={isSubmitting}
						className="w-full sm:w-auto"
					>
						{isSubmitting ? "Processing..." : "Reject"}
					</Button>

					<Button
						variant="primary"
						onClick={() => onApprove(comment)}
						disabled={isSubmitting}
						className="w-full sm:w-auto"
					>
						{isSubmitting ? "Processing..." : "Approve"}
					</Button>
				</div>
			</div>
		</div>
	);
}
