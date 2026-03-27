import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Briefcase } from "lucide-react";
import Button from "../../common/Button";
import Modal from "../../common/Modal";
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
	const [activeAction, setActiveAction] = useState<"approve" | "reject" | null>(
		null
	);

	useEffect(() => {
		if (isOpen) {
			setComment("");
			setActiveAction(null);
		}
	}, [isOpen, request?.id]);

	useEffect(() => {
		if (!isSubmitting) setActiveAction(null);
	}, [isSubmitting]);

	const formatDate = (d?: string | null) => {
		if (!d) return "";
		const date = new Date(d);
		return isNaN(date.getTime()) ? "" : format(date, "dd MMM yyyy");
	};

	if (!isOpen || !request) return null;

	const startText = formatDate(request.startDate);
	const endText = formatDate(request.endDate);
	const dateText =
		startText && endText && startText !== endText
			? `${startText} \u2192 ${endText}`
			: startText || endText;

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			title="Employee Request"
			icon={<Briefcase className="w-5 h-5 text-white" />}
			showHeader={false}
			footer={
				<div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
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
						onClick={() => {
							setActiveAction("reject");
							onReject(comment);
						}}
						disabled={isSubmitting}
						className="w-full sm:w-auto"
					>
						{isSubmitting && activeAction === "reject"
							? "Processing..."
							: "Reject"}
					</Button>

					<Button
						variant="primary"
						onClick={() => {
							setActiveAction("approve");
							onApprove(comment);
						}}
						disabled={isSubmitting}
						className="w-full sm:w-auto"
					>
						{isSubmitting && activeAction === "approve"
							? "Processing..."
							: "Approve"}
					</Button>
				</div>
			}
		>
			<div className="space-y-3">
				<div>
					<h3 className="text-lg sm:text-xl font-semibold leading-6">
						{request.user.name}
					</h3>
					<p className="text-sm text-gray-500">
						{request.user.email} \u2022 {request.type}
					</p>
					{dateText && <p className="text-sm text-gray-600 mt-2">{dateText}</p>}
				</div>

				<p className="text-sm">
					<span className="font-semibold">Reason:</span> {request.reason}
				</p>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Message for employee
					</label>
					<textarea
						placeholder="Message for employee..."
						value={comment}
						onChange={(event) => setComment(event.target.value)}
						className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none"
						rows={4}
					/>
				</div>
			</div>
		</Modal>
	);
}
