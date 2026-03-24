import { useEffect, useMemo, useRef, useState } from "react";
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
	Edit2,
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
	useUpdateProfileAvatarMutation,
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
	const fileInputRef = useRef<HTMLInputElement>(null);

	const { data, isLoading } = useProfileQuery();
	const updateMutation = useUpdateProfileMutation();
	const updateAvatarMutation = useUpdateProfileAvatarMutation();

	const containerClass = embedded
		? "space-y-6"
		: "min-h-screen bg-gray-50 space-y-6 animate-[fadeSlideDown_.25s_ease-out]";

	const [form, setForm] = useState({
		name: "",
		contact: "",
	});
	const [avatarFile, setAvatarFile] = useState<File | null>(null);

	const avatarPreviewUrl = useMemo(() => {
		if (!avatarFile) return null;
		return URL.createObjectURL(avatarFile);
	}, [avatarFile]);

	useEffect(() => {
		return () => {
			if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
		};
	}, [avatarPreviewUrl]);

	if (isLoading || !data) return null;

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
		setAvatarFile(null);
		setIsEditModalOpen(true);
	};

	/* Save Profile */
	const handleSave = async () => {
		try {
			if (avatarFile) {
				await updateAvatarMutation.mutateAsync(avatarFile);
			}
			await updateMutation.mutateAsync(form);
			toast.success("Profile updated");
			setIsEditModalOpen(false);
		} catch {
			toast.error("Update failed");
		}
	};

	const handlePickAvatar = () => {
		fileInputRef.current?.click();
	};

	const handleAvatarChange = (file: File | null) => {
		if (!file) return;

		const maxBytes = 5 * 1024 * 1024;
		if (file.size > maxBytes) {
			toast.error("Image must be under 5MB");
			return;
		}

		if (!file.type.startsWith("image/")) {
			toast.error("Please select an image file");
			return;
		}

		setAvatarFile(file);
	};

	const handlePasswordSubmit = () => {
		toast.success("Password changed");
		setIsPasswordModalOpen(false);
	};

	return (
		<div className="min-h-screen bg-gray-50 ">
			<div className="space-y-6">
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
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
					{/* LEFT */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
							<ProfileHeader
								name={data.name}
								title={data.role}
								department={data.department}
								avatarUrl={data.avatar ?? undefined}
								onEditClick={openEditModal}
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
						<div className="flex justify-end gap-3">
							<Button
								variant="secondary"
								onClick={() => setIsEditModalOpen(false)}
							>
								Cancel
							</Button>

							<Button variant="dark" onClick={handleSave}>
								Save
							</Button>
						</div>
					}
				>
					<div className="space-y-5">
						<div className="flex sm:flex-col  sm:items-center gap-4 ">
							<div className="w-20 h-20 max-sm:w-25 max-sm:h-25  rounded-2xl bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center shrink-0 relative">
								{avatarPreviewUrl || data.avatar ? (
									<img
										src={avatarPreviewUrl ?? (data.avatar as string)}
										alt="Profile"
										className="w-full h-full object-cover "
									/>
								) : (
									<User className="w-8 h-8 text-gray-400" />
								)}
								<div className="absolute right-1 bottom-1 flex items-center gap-2 flex-wrap">
									<button className="cursor-pointer" onClick={handlePickAvatar}>
										<Edit2 className="w-4 h-4" />
									</button>
									{avatarFile && <></>}
								</div>
							</div>

							<div className="min-w-0">
								<p className="text-sm max-sm:ml-1 sm:text-center font-medium text-gray-800">
									Profile photo
								</p>
								{/* <p className="text-xs  max-sm:ml-1 text-gray-500 mt-1 sm:text-center">
									PNG, JPG up to 5MB
								</p> */}
							</div>

							<input
								ref={fileInputRef}
								type="file"
								accept="image/*"
								className="hidden"
								onChange={(e) =>
									handleAvatarChange(e.target.files?.[0] ?? null)
								}
							/>
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
							<div className="sm:col-span-2">
								<label className="ml-1 text-sm font-medium text-gray-700">
									Name
								</label>
								<input
									value={form.name}
									placeholder="Enter your name"
									onChange={(e) => setForm({ ...form, name: e.target.value })}
									className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
								/>
							</div>

							<div className="sm:col-span-2">
								<label className="ml-1 text-sm font-medium text-gray-700">
									Phone Number
								</label>
								<input
									value={form.contact}
									placeholder="Enter phone number"
									onChange={(e) =>
										setForm({ ...form, contact: e.target.value })
									}
									className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
								/>
							</div>
						</div>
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
