import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../components/common/Input";
import {
	EmailIcon,
	PasswordIcon,
	EyeIcon,
	EyeOffIcon,
} from "../components/icons/Icons";
import { useLoginMutation } from "../store/auth/useLoginMutation";
import ForgotPasswordModal from "../components/modal/ForgotPasswordModal";
import OtpVerificationModal from "../components/modal/OtpVerificationModal";
import ResetPasswordModal from "../components/modal/ResetPasswordModal";

const loginSchema = z.object({
	email: z.string().email("Invalid email address"),
	password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
	const [showPassword, setShowPassword] = useState(false);
	const [submitError, setSubmitError] = useState("");

	const loginMutation = useLoginMutation();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	});

	const onSubmit = (data: LoginFormData) => {
		setSubmitError("");

		loginMutation.mutate(data, {
			onError: (error: any) => {
				setSubmitError(error?.message || "Login Failed");
			},
		});
	};

	/** Forgot Password Flow States */
	const [forgotVisible, setForgotVisible] = useState(false);
	const [otpVisible, setOtpVisible] = useState(false);
	const [resetVisible, setResetVisible] = useState(false);

	const [forgotEmail, setForgotEmail] = useState("");
	const [otp, setOtp] = useState("");

	return (
		<div className="min-h-screen flex items-center justify-center bg-primary p-4 relative overflow-hidden">
			<div className="relative z-10 w-full max-w-md">
				{/* Logo */}
				<div className="text-center mb-10">
					<div className="mx-auto mb-4 flex h-16 w-18 items-center justify-center rounded-2xl bg-primary shadow-xl">
						<img alt="Company Logo" className="h-10 w-10" src="/logo.svg" />
					</div>
					<h1 className="text-3xl font-medium text-white">CheckPoint</h1>
					<p className="text-sm text-white/80">Employee Attendance Portal</p>
				</div>

				{/* Login Card */}
				<div className="rounded-3xl bg-card p-8 shadow-2xl">
					<h2 className="mb-3 text-xl font-medium text-dark">Welcome back</h2>

					<form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
						<Input
							error={errors.email?.message}
							iconLeft={<EmailIcon />}
							label="Email"
							placeholder="your.email@company.com"
							{...register("email")}
							type="email"
						/>

						<Input
							error={errors.password?.message}
							iconLeft={<PasswordIcon />}
							label="Password"
							placeholder="Enter your password"
							{...register("password")}
							type={showPassword ? "text" : "password"}
							iconRight={
								<button
									aria-label={showPassword ? "Hide password" : "Show password"}
									className="text-medium hover:text-primary transition-colors"
									type="button"
									onClick={() => setShowPassword((prev) => !prev)}
								>
									{showPassword ? <EyeIcon /> : <EyeOffIcon />}
								</button>
							}
						/>

						<div className="text-right">
							<a
								className="text-sm text-primary hover:underline focus:underline focus:outline-none"
								href="#"
								onClick={(e) => {
									e.preventDefault();
									setForgotVisible(true);
								}}
							>
								Forgot password?
							</a>
						</div>

						{submitError && (
							<p className="text-sm text-red-500">{submitError}</p>
						)}

						<button
							type="submit"
							disabled={loginMutation.isPending}
							aria-busy={loginMutation.isPending}
							className="w-full cursor-pointer rounded-xl bg-primary py-3 font-medium text-white shadow-lg shadow-primary/30
                            transition-all duration-200
                            hover:bg-primary/90 hover:shadow-xl
                            active:scale-95
                            focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50
                           disabled:opacity-70 disabled:cursor-not-allowed"
						>
							{loginMutation.isPending ? "Loging in..." : "Log in"}{" "}
						</button>
					</form>
				</div>


			</div>

			{/* MODALS */}

			<ForgotPasswordModal
				visible={forgotVisible}
				onClose={() => setForgotVisible(false)}
				onNext={(email) => {
					setForgotEmail(email);
					setForgotVisible(false);
					setOtpVisible(true);
				}}
			/>

			<OtpVerificationModal
				visible={otpVisible}
				email={forgotEmail}
				onClose={() => setOtpVisible(false)}
				onNext={(otpValue) => {
					setOtp(otpValue);
					setOtpVisible(false);
					setResetVisible(true);
				}}
			/>

			<ResetPasswordModal
				visible={resetVisible}
				email={forgotEmail}
				otp={otp}
				onClose={() => setResetVisible(false)}
				onResetSuccess={() => {
					setResetVisible(false);

					alert("Password reset successfully! Please login.");
				}}
			/>
		</div>
	);
};

export default Login;
