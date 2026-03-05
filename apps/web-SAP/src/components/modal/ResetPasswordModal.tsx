import { FC, useState } from "react";
import Input from "../common/Input";
import { PasswordIcon } from "../icons/Icons";
import { api } from "../../store/api/axios";

interface Props {
    visible: boolean;
    email: string;
    otp: string;
    onClose: () => void;
    onResetSuccess: () => void;
}

interface ApiResponse {
    success: boolean;
    message?: string;
    [key: string]: any;
}

const PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

const ResetPasswordModal: FC<Props> = ({ visible, email, otp, onClose, onResetSuccess }) => {
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const resetPassword = async () => {
        setError("");
        if (!PASSWORD_REGEX.test(password))
            return setError("Min 8 chars, 1 uppercase, 1 lowercase & 1 number");

        try {
            setLoading(true);

            const res = await api.post<ApiResponse>(
                "/api/auth/otp/password-reset/reset",
                { email, otp, password },
                { headers: { skipAuth: "true" } }
            );

            if (res.data.success) {
                onResetSuccess();
            } else {
                setError(res.data.message || "Failed to reset password");
            }
        } catch (err: any) {
            console.error("Reset Password Error:", err.response?.data || err.message);
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
                <h2 className="text-xl font-semibold mb-4">Reset Password</h2>
                <Input
                    label="New Password"
                    placeholder="Enter new password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    iconLeft={<PasswordIcon />}
                    error={error}
                />
                <div className="flex justify-end gap-2 mt-4">
                    <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">
                        Cancel
                    </button>
                    <button
                        onClick={resetPassword}
                        className="px-4 py-2 rounded bg-primary text-white"
                        disabled={loading}
                    >
                        {loading ? "Resetting..." : "Reset Password"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordModal;
