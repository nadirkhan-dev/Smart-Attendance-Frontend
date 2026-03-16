import { type FormEvent, useMemo, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import toast from "react-hot-toast";
import Input from "../components/common/Input";
import { EyeIcon, EyeOffIcon, PasswordIcon } from "../components/icons/Icons";
import { api } from "../store/api/axios";

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

interface ApiResponse {
	success?: boolean;
	message?: string;
}

function getLinkParams() {
	const params = new URLSearchParams(window.location.search);
	return {
		token: params.get("token") ?? params.get("inviteToken") ?? "",
		email: params.get("email") ?? "",
		otp: params.get("otp") ?? params.get("code") ?? "",
	};
}

const SetPassword = () => {
	const router = useRouter();
	const { token, email, otp } = useMemo(() => getLinkParams(), []);

	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [error, setError] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	const hasValidLinkData = Boolean(token || (email && otp));

	const submit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError("");

		if (!hasValidLinkData) {
			setError("Invalid set-password link. Please request a new email.");
			return;
		}

		if (!PASSWORD_REGEX.test(password)) {
			setError(
				"Password must be 8+ characters with uppercase, lowercase, and number."
			);
			return;
		}

		if (password !== confirmPassword) {
			setError("Password and confirm password do not match.");
			return;
		}

		try {
			setSubmitting(true);

			if (token) {
				const endpoint =
					import.meta.env.VITE_SET_PASSWORD_ENDPOINT ??
					"/api/auth/set-password";
				await api.post<ApiResponse>(
					endpoint,
					{ token, password },
					{ headers: { skipAuth: "true" } }
				);
			} else {
				await api.post<ApiResponse>(
					"/api/auth/otp/password-reset/reset",
					{ email, otp, password },
					{ headers: { skipAuth: "true" } }
				);
			}

			toast.success("Password set successfully. Redirecting to login...");
			setTimeout(() => {
				router.history.push("/login");
			}, 700);
		} catch (err: any) {
			console.error(
				"Set password failed:",
				err?.response?.status,
				err?.response?.data?.message ?? err?.message
			);
			setError(
				err?.response?.data?.message ??
					"Unable to set password. Please try again."
			);
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-primary p-4 relative overflow-hidden animate-[fadeSlideDown_.25s_ease-out]">
			<div className="relative z-10 w-full max-w-md">
				<div className="text-center mb-10">
					<div className="mx-auto mb-4 flex h-16 w-18 items-center justify-center rounded-2xl bg-primary shadow-xl">
						<img alt="Company Logo" className="h-10 w-10" src="/logo.svg" />
					</div>
					<h1 className="text-3xl font-medium text-white">CheckPoint</h1>
					<p className="text-sm text-white/80">Set your account password</p>
				</div>

				<div className="rounded-3xl bg-card p-8 shadow-2xl">
					<h2 className="mb-3 text-xl font-medium text-dark">
						Create Password
					</h2>

					<form className="space-y-5" onSubmit={submit}>
						<Input
							error={error}
							iconLeft={<PasswordIcon />}
							label="New Password"
							placeholder="Enter new password"
							type={showPassword ? "text" : "password"}
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							iconRight={
								<button
									aria-label={showPassword ? "Hide password" : "Show password"}
									className="inline-flex h-9 w-9 appearance-none items-center justify-center rounded-lg border-0 bg-transparent p-0 text-medium transition-colors hover:bg-gray-100 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
									type="button"
									onClick={() => setShowPassword((prev) => !prev)}
								>
									{showPassword ? <EyeIcon /> : <EyeOffIcon />}
								</button>
							}
						/>

						<Input
							iconLeft={<PasswordIcon />}
							label="Confirm Password"
							placeholder="Confirm password"
							type={showConfirmPassword ? "text" : "password"}
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							iconRight={
								<button
									aria-label={
										showConfirmPassword ? "Hide password" : "Show password"
									}
									className="inline-flex h-9 w-9 appearance-none items-center justify-center rounded-lg border-0 bg-transparent p-0 text-medium transition-colors hover:bg-gray-100 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
									type="button"
									onClick={() => setShowConfirmPassword((prev) => !prev)}
								>
									{showConfirmPassword ? <EyeIcon /> : <EyeOffIcon />}
								</button>
							}
						/>

						<button
							className="w-full cursor-pointer rounded-xl bg-primary py-3 font-medium text-white shadow-lg shadow-primary/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
							type="submit"
							disabled={submitting}
							aria-busy={submitting}
						>
							{submitting ? "Setting password..." : "Set Password"}
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default SetPassword;
