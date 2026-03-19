import { useState } from "react";
import { Plus } from "lucide-react";
import Button from "../../components/common/Button";
import RequestCard from "../../components/employee-dashboard/wfh/RequestCard";
import RequestWFHModal from "../../components/employee-dashboard/wfh/RequestWFHModal";
import type { WFHModalOutput } from "../../store/employee-dashboard/wfh/wfh.type";
import toast from "react-hot-toast";
import {
	useMyWfhRequests,
	useCreateWfh,
} from "../../store/employee-dashboard/wfh/wfh.store";
import Skeleton from "../../components/common/Skeleton";

export default function WFHRequests() {
	const [isWFHModalOpen, setIsWFHModalOpen] = useState(false);

	const { data: requests = [], isLoading } = useMyWfhRequests();
	const createWfh = useCreateWfh();

	const handleSubmit = async (data: WFHModalOutput) => {
		const start = data.startDate!;
		const end = data.endDate ?? data.startDate!;

		const alreadyExists = requests.some((r) => {
			const rStart = r.startDate!;
			const rEnd = r.endDate ?? r.startDate!;
			return (
				new Date(start) <= new Date(rEnd) && new Date(end) >= new Date(rStart)
			);
		});

		if (alreadyExists) {
			toast("WFH request already exists for selected date(s)");
			return;
		}

		try {
			await createWfh.mutateAsync({
				...data,
				endDate: data.endDate ?? data.startDate,
			});
			setIsWFHModalOpen(false);
		} catch (err: any) {
			toast(err?.response?.data?.message ?? "Backend rejected request");
		}
	};

	return (
		<div className="space-y-6 animate-[fadeSlideDown_.25s_ease-out]">
			{/* Header */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div>
					<h2 className="text-xl font-semibold">Work From Home Requests</h2>
					<p className="text-sm text-gray-600">
						{requests.length} total requests
					</p>
				</div>

				<Button
					variant="dark"
					onClick={() => setIsWFHModalOpen(true)}
					className="w-full sm:w-auto flex items-center justify-center gap-2"
				>
					<Plus className="w-4 h-4" />
					Request WFH
				</Button>
			</div>

			{/* Loading */}
			{isLoading && (
				<div className="space-y-4" aria-busy="true">
					{Array.from({ length: 4 }).map((_, index) => (
						<div
							key={index}
							className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"
						>
							<div className="flex items-center justify-between gap-3">
								<div className="min-w-0 flex-1 space-y-2">
									<Skeleton className="h-5 w-56 max-w-full" />
									<Skeleton className="h-4 w-40" />
								</div>
								<Skeleton className="h-7 w-20 rounded-full shrink-0" />
							</div>
						</div>
					))}
				</div>
			)}

			{/* Empty State */}
			{!isLoading && requests.length === 0 && (
				<div className="bg-white rounded-2xl p-10 sm:p-12 text-center text-gray-600">
					No WFH requests found
				</div>
			)}

			{/* Requests List */}
			<div className="space-y-4">
				{requests.map((req) => (
					<RequestCard key={req.id} request={req} />
				))}
			</div>

			{/* Modal */}
			<RequestWFHModal
				isOpen={isWFHModalOpen}
				onClose={() => setIsWFHModalOpen(false)}
				onSubmit={handleSubmit}
			/>
		</div>
	);
}
