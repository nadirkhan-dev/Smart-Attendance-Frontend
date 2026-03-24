import { useState } from "react";
import { format } from "date-fns";
import {
	Mail,
	Phone,
	MapPin,
	Calendar,
	Building,
	PhoneCall,
	Clock,
	TrendingUp,
	Key,
	User,
} from "lucide-react";
import StatCard from "../../components/employee-dashboard/profile/StatCard";
import ProfileHeader from "../../components/employee-dashboard/profile/ProfileHeader";
import InfoSection from "../../components/employee-dashboard/profile/InfoCard";
import ChangePasswordModal from "../../components/employee-dashboard/profile/ChangePasswordModal";
import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import Skeleton from "../../components/common/Skeleton";
import {
	useProfileQuery,
	useUpdateProfileMutation,
} from "../../store/employee-dashboard/profile/profile.store";
import toast from "react-hot-toast";

type Props = {
	embedded?: boolean;
};

function ProfileSkeleton({ embedded }: { embedded: boolean }) {
	const containerClass = embedded
		? "space-y-6"
		: "min-h-screen bg-gray-50 space-y-6 animate-[fadeSlideDown_.25s_ease-out]";

	return (
		<div className={containerClass} aria-busy="true">
			<div className="space-y-2">
				<Skeleton className="h-6 w-24" />
				<Skeleton className="h-4 w-56" />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6">
				<div className="lg:col-span-3 bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-6">
					<div className="flex items-center gap-4">
						<Skeleton className="h-16 w-16 rounded-2xl" />
						<div className="flex-1 space-y-2">
							<Skeleton className="h-5 w-40" />
							<Skeleton className="h-4 w-20" />
							<Skeleton className="h-9 w-28 rounded-xl" />
						</div>
					</div>

					<div className="border-t border-gray-100" />

					<div className="space-y-3">
						<Skeleton className="h-4 w-44" />
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
							<Skeleton className="h-14 w-full rounded-xl" />
							<Skeleton className="h-14 w-full rounded-xl" />
							<Skeleton className="h-14 w-full rounded-xl" />
							<Skeleton className="h-14 w-full rounded-xl" />
						</div>
					</div>
				</div>

				<div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6">
					<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
						<Skeleton className="h-4 w-24" />
						<Skeleton className="h-12 w-full rounded-xl" count={4} />
					</div>

					<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
						<Skeleton className="h-4 w-24" />
						<Skeleton className="h-12 w-full rounded-xl" />
					</div>
				</div>
			</div>
		</div>
	);
}

export default function Profile({ embedded = false }: Props) {
	const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);

	const { data, isLoading } = useProfileQuery();
	const updateMutation = useUpdateProfileMutation();

	const containerClass = embedded
		? "space-y-6"
		: "min-h-screen bg-gray-50 space-y-6 animate-[fadeSlideDown_.25s_ease-out]";

	const [form, setForm] = useState({
		name: "",
		contact: "",
	});

	if (isLoading) return <ProfileSkeleton embedded={embedded} />;
	if (!data) return <div className={containerClass} />;

	const stats = {
		attendanceRate: data?.monthlyStats?.attendanceRate ?? 0,
		daysPresent: data?.monthlyStats?.daysPresent ?? 0,
		workingDays: data?.monthlyStats?.workingDays ?? 0,
		totalHours: data?.monthlyStats?.totalHours ?? 0,
		onTimePercentage: data?.monthlyStats?.onTimePercentage ?? 0,
	};

	/* Open Edit Modal */
	const openEditModal = () => {
		setForm({
			name: data.name ?? "",
			contact: data.contact ?? "",
		});
		setIsEditModalOpen(true);
	};

	/* Save Profile */
	const handleSave = async () => {
		try {
			await updateMutation.mutateAsync(form);
			toast.success("Profile updated");
			setIsEditModalOpen(false);
		} catch {
			toast.error("Update failed");
		}
	};

	const handlePasswordSubmit = () => {
		toast.success("Password changed");
		setIsPasswordModalOpen(false);
	};

	return (
		<div className={containerClass}>
			{/* HEADER */}
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h2 className="text-xl font-semibold text-gray-900">Profile</h2>
					<p className="text-sm text-gray-600">
						Manage your personal information
					</p>
				</div>
			</div>

			{/* CONTENT */}
			<div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6">
				{/* LEFT */}
				<div className="lg:col-span-3">
					<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
						<ProfileHeader
							name={data.name}
							title={data.role}
							department={data.department}
							onEditClick={openEditModal}
						/>

						<div className="border-t border-gray-100 my-6" />

						<InfoSection
							title="Contact Information"
							items={[
								{
									icon: <Mail className="w-4 h-4 text-gray-400" />,
									label: "Email",
									value: data.email,
								},
								{
									icon: <Phone className="w-4 h-4 text-gray-400" />,
									label: "Phone",
									value: data.contact || "—",
								},
								{
									icon: <MapPin className="w-4 h-4 text-gray-400" />,
									label: "Preferred Office",
									value: data.department,
								},
							]}
						/>

						<div className="border-t border-gray-100 my-6" />

						<InfoSection
							title="Employment Details"
							items={[
								{
									icon: <Building className="w-4 h-4 text-gray-400" />,
									label: "Employee ID",
									value: data.id,
								},
								{
									icon: <Calendar className="w-4 h-4 text-gray-400" />,
									label: "Join Date",
									value: format(new Date(data.createdAt), "MMMM d, yyyy"),
								},
							]}
						/>

						<div className="border-t border-gray-100 my-6" />

						<InfoSection
							title="Emergency Contact"
							items={[
								{
									icon: <PhoneCall className="w-4 h-4 text-gray-400" />,
									label: "Contact Name",
									value: "—",
								},
								{
									icon: <Phone className="w-4 h-4 text-gray-400" />,
									label: "Contact Phone",
									value: "—",
								},
							]}
						/>
					</div>
				</div>

				{/* RIGHT */}
				<div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
					<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
						<h3 className="text-sm font-semibold text-gray-900 mb-4">
							This Month
						</h3>

						<div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-4">
							<StatCard
								icon={
									<div className="w-5 h-5 bg-primary-light rounded-full flex items-center justify-center">
										<div className="w-2 h-2 bg-primary rounded-full" />
									</div>
								}
								label="Attendance Rate"
								singleLineLabel
								value={`${stats.attendanceRate}%`}
								progress={stats.attendanceRate}
								color="bg-primary"
							/>

							<StatCard
								icon={<Calendar className="w-5 h-5 text-gray-400" />}
								label="Days Present"
								singleLineLabel
								value={`${stats.daysPresent} / ${stats.workingDays}`}
							/>

							<StatCard
								icon={<Clock className="w-5 h-5 text-gray-400" />}
								label="Total Hours"
								value={`${stats.totalHours}h`}
							/>

							<StatCard
								icon={<TrendingUp className="w-5 h-5 text-primary" />}
								label="On-time Rate"
								value={`${stats.onTimePercentage}%`}
							/>
						</div>
					</div>

					<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
						<h3 className="text-sm font-semibold text-gray-900 mb-4">
							Security
						</h3>

						<button
							onClick={() => setIsPasswordModalOpen(true)}
							className="cursor-pointer flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 hover:text-gray-900 bg-gray-50 rounded-lg p-3"
						>
							<div className="flex items-center gap-3">
								<Key className="w-4 h-4 text-gray-400" />
								Change Password
							</div>
							<span className="text-gray-400">→</span>
						</button>
					</div>
				</div>
			</div>

			{/* EDIT PROFILE MODAL */}
			<Modal
				isOpen={isEditModalOpen}
				onClose={() => setIsEditModalOpen(false)}
				title="Edit Profile"
				icon={<User className="w-5 h-5 text-white" />}
				footer={
					<>
						<Button
							variant="secondary"
							onClick={() => setIsEditModalOpen(false)}
						>
							Cancel
						</Button>

						<Button variant="dark" onClick={handleSave}>
							Save
						</Button>
					</>
				}
			>
				<div className="space-y-4">
					<div>
						<label className="text-sm font-medium text-gray-700">Name</label>
						<input
							value={form.name}
							onChange={(e) => setForm({ ...form, name: e.target.value })}
							className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
						/>
					</div>

					<div>
						<label className="text-sm font-medium text-gray-700">
							Phone Number
						</label>
						<input
							value={form.contact}
							onChange={(e) => setForm({ ...form, contact: e.target.value })}
							className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
						/>
					</div>
				</div>
			</Modal>

			<ChangePasswordModal
				isOpen={isPasswordModalOpen}
				onClose={() => setIsPasswordModalOpen(false)}
				onSubmit={handlePasswordSubmit}
			/>
		</div>
	);
}
