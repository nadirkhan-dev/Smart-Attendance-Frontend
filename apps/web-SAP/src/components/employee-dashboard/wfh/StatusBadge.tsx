import { CheckCircle2, Clock, XCircle } from "lucide-react";
import type { WFHStatus } from "../types/wfh";

interface Props {
	status: WFHStatus;
}

const config = {
	approved: {
		label: "Approved",
		color: "bg-primary-light text-teal-700",
		icon: CheckCircle2,
	},
	pending: {
		label: "Pending",
		color: "bg-orange-100 text-orange-700",
		icon: Clock,
	},
	rejected: {
		label: "Rejected",
		color: "bg-red-100 text-red-700",
		icon: XCircle,
	},
};

export default function StatusBadge({ status }: Props) {
	const { label, color, icon: Icon } = config[status];

	return (
		<span
			className={`inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-xs font-medium ${color}`}
		>
			<Icon className="w-3.5 h-3.5" />
			{label}
		</span>
	);
}
