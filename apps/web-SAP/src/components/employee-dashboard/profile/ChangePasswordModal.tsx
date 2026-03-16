import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Key } from "lucide-react";
import Modal from "../../common/Modal";
import Input from "../../common/Input";
import Button from "../../common/Button";
import { changePasswordApi } from "../../../store/employee-dashboard/profile/profile.api";
import toast from "react-hot-toast";

const schema = z
	.object({
		currentPassword: z.string().min(1, "Current password is required"),
		newPassword: z
			.string()
			.min(8, "Password must be at least 8 characters")
			.regex(/[A-Z]/, "Must contain at least one uppercase letter")
			.regex(/[a-z]/, "Must contain at least one lowercase letter")
			.regex(/[0-9]/, "Must contain at least one number"),
		confirmPassword: z.string(),
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	});

type FormData = z.infer<typeof schema>;

interface Props {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (data: { currentPassword: string; newPassword: string }) => void;
}

export default function ChangePasswordModal({ isOpen, onClose }: Props) {
	const [showPassword, setShowPassword] = useState({
		current: false,
		new: false,
		confirm: false,
	});

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<FormData>({
		resolver: zodResolver(schema),
	});

	const handleClose = () => {
		reset();
		onClose();
	};

	useEffect(() => {
		const handler = (e: any) => e.key === "Escape" && onClose();
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, []);

	const handlePasswordSubmit: SubmitHandler<FormData> = async (data) => {
		try {
			const res = await changePasswordApi({
				currentPassword: data.currentPassword,
				newPassword: data.newPassword,
			});

			if (res.success) {
				toast("Password changed successfully!");
			} else {
				toast("Failed to change password: " + res.message);
			}
		} catch (err: any) {
			toast("Error changing password: " + (err.message || err));
		} finally {
			handleClose();
		}
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			title="Change Password"
			icon={<Key className="w-5 h-5 text-white" />}
			size="sm"
		>
			<form onSubmit={handleSubmit(handlePasswordSubmit)} className="space-y-5">
				{/* Current Password */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Current Password
					</label>
					<div className="relative">
						<Input
							type={showPassword.current ? "text" : "password"}
							{...register("currentPassword")}
							placeholder="••••••••"
							className="pr-10"
						/>
						<button
							type="button"
							onClick={() =>
								setShowPassword((s) => ({ ...s, current: !s.current }))
							}
							className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 appearance-none items-center justify-center rounded-lg border-0 bg-transparent p-0 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
						>
							{showPassword.current ? (
								<Eye className="w-4 h-4" />
							) : (
								<EyeOff className="w-4 h-4" />
							)}
						</button>
					</div>
					{errors.currentPassword && (
						<p className="mt-1 text-xs text-red-600">
							{errors.currentPassword.message}
						</p>
					)}
				</div>

				{/* New Password */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						New Password
					</label>
					<div className="relative">
						<Input
							type={showPassword.new ? "text" : "password"}
							{...register("newPassword")}
							placeholder="••••••••"
							className="pr-10"
						/>
						<button
							type="button"
							onClick={() => setShowPassword((s) => ({ ...s, new: !s.new }))}
							className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 appearance-none items-center justify-center rounded-lg border-0 bg-transparent p-0 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
						>
							{showPassword.new ? (
								<EyeOff className="w-4 h-4" />
							) : (
								<Eye className="w-4 h-4" />
							)}
						</button>
					</div>
					{errors.newPassword && (
						<p className="mt-1 text-xs text-red-600">
							{errors.newPassword.message}
						</p>
					)}
				</div>

				{/* Confirm Password */}
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Confirm New Password
					</label>
					<div className="relative">
						<Input
							type={showPassword.confirm ? "text" : "password"}
							{...register("confirmPassword")}
							placeholder="••••••••"
							className="pr-10"
						/>
						<button
							type="button"
							onClick={() =>
								setShowPassword((s) => ({ ...s, confirm: !s.confirm }))
							}
							className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 appearance-none items-center justify-center rounded-lg border-0 bg-transparent p-0 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
						>
							{showPassword.confirm ? (
								<EyeOff className="w-4 h-4" />
							) : (
								<Eye className="w-4 h-4" />
							)}
						</button>
					</div>
					{errors.confirmPassword && (
						<p className="mt-1 text-xs text-red-600">
							{errors.confirmPassword.message}
						</p>
					)}
				</div>

				{/* Buttons */}
				<div className="flex items-center justify-end gap-3 pt-4">
					<Button type="button" variant="secondary" onClick={handleClose}>
						Cancel
					</Button>
					<Button type="submit" variant="dark">
						Update Password
					</Button>
				</div>
			</form>
		</Modal>
	);
}
