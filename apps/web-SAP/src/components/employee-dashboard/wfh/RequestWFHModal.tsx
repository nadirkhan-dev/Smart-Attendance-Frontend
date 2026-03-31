import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Home, Upload } from "lucide-react";
import Modal from "../../common/Modal";
import Input from "../../common/Input";
import Button from "../../common/Button";
import type { WFHModalOutput } from "../../../store/employee-dashboard/wfh/wfh.type";

const schema = z
	.object({
		startDate: z.string().min(1, "Start date is required"),
		endDate: z.string().optional(),
		reason: z.string().min(10, "Reason must be at least 10 characters"),
	})
	.refine(
		(data) =>
			!data.endDate || new Date(data.endDate) >= new Date(data.startDate),
		{
			message: "End date cannot be before start date",
			path: ["endDate"],
		}
	);

type FormData = z.infer<typeof schema>;

interface Props {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (data: WFHModalOutput) => Promise<boolean | void>;
}

export default function RequestWFHModal({ isOpen, onClose, onSubmit }: Props) {
	const [attachments, setAttachments] = useState<string[]>([]);

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<FormData>({
		resolver: zodResolver(schema),
	});

	const handleClose = () => {
		reset();
		setAttachments([]);
		onClose();
	};

	const handleFormSubmit: SubmitHandler<FormData> = async (data) => {
		const toISO = (date: string) => new Date(date + "T00:00:00Z").toISOString();

		const submitData: WFHModalOutput = {
			startDate: toISO(data.startDate),
			endDate: toISO(data.endDate || data.startDate),
			reason: data.reason,
			type: "FULL_DAY",
		};

		const shouldClose = await onSubmit(submitData);
		if (shouldClose !== false) {
			handleClose();
		}
	};

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const files = event.target.files;
		if (!files) return;

		const names = Array.from(files).map((f) => f.name);
		setAttachments((prev) => [...prev, ...names]);
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			title="Request Work From Home"
			icon={<Home className="w-5 h-5 text-white" />}
		>
			<form
				onSubmit={handleSubmit(handleFormSubmit)}
				className="space-y-4 px-1 sm:px-0"
			>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Date(s) <span className="text-red-600">*</span>
					</label>

					<div className="flex flex-col sm:flex-row sm:items-center gap-3">
						<div className="relative flex-1">
							<Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
							<Input
								type="date"
								className="pl-10 w-full"
								{...register("startDate")}
							/>
						</div>

						<span className="text-sm text-gray-500 text-center sm:text-left">
							to
						</span>

						<div className="relative flex-1">
							<Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
							<Input
								type="date"
								className="pl-10 w-full"
								{...register("endDate")}
							/>
						</div>
					</div>

					{errors.startDate && (
						<p className="mt-1 text-xs text-red-600">
							{errors.startDate.message}
						</p>
					)}

					{errors.endDate && (
						<p className="mt-1 text-xs text-red-600">
							{errors.endDate.message}
						</p>
					)}

					<p className="mt-1 text-xs text-gray-500">
						Leave end date empty for single-day requests
					</p>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Reason <span className="text-red-600">*</span>
					</label>
					<Input
						as="textarea"
						rows={3}
						className="w-full"
						{...register("reason")}
						placeholder="Please provide a brief explanation for your WFH request..."
					/>
					{errors.reason && (
						<p className="mt-1 text-xs text-red-600">{errors.reason.message}</p>
					)}
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Attachments (Optional)
					</label>
					<label className="flex flex-col items-center justify-center w-full h-28 sm:h-32 px-4 transition bg-gray-50 border-2 border-gray-200 border-dashed rounded-xl cursor-pointer hover:bg-gray-100">
						<Upload className="w-7 h-7 sm:w-8 sm:h-8 mb-2 text-gray-400" />
						<p className="text-xs sm:text-sm text-gray-600 text-center">
							Click to upload supporting documents
						</p>
						<input
							type="file"
							multiple
							className="hidden"
							onChange={handleFileChange}
						/>
					</label>

					{attachments.length > 0 && (
						<div className="mt-2 flex flex-wrap gap-2">
							{attachments.map((file, i) => (
								<span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
									{file}
								</span>
							))}
						</div>
					)}
				</div>
				<div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
					<Button
						type="button"
						variant="secondary"
						onClick={handleClose}
						className="w-full sm:w-auto"
					>
						Cancel
					</Button>
					<Button type="submit" variant="dark" className="w-full sm:w-auto">
						Submit Request
					</Button>
				</div>
			</form>
		</Modal>
	);
}
