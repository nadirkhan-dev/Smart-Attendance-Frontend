import { FC, useState } from "react";
import Input from "../common/Input";
import { EmailIcon } from "../icons/Icons";
import { api } from "../../store/api/axios";

interface Props {
    visible: boolean;
    onClose: () => void;
    onNext: (email: string) => void;
}

const ForgotPasswordModal: FC<Props> = ({ visible, onClose, onNext }) => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const requestOtp = async () => {
        setError("");
        if (!email) return setError("Email is required");

        try {
            setLoading(true);
            const res = await api.post("/api/auth/otp/password-reset/request", { email });
            if (res.data.success) {
                onNext(email); // go to OTP modal
            }
        } catch (err: any) {
            setError(err?.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
                <h2 className="text-xl font-semibold mb-4">Forgot Password</h2>
                <Input
                    label="Email"
                    placeholder="your.email@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    iconLeft={<EmailIcon />}
                    error={error}
                />
                <div className="flex justify-end gap-2 mt-4">
                    <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
                    <button
                        onClick={requestOtp}
                        className="px-4 py-2 rounded bg-primary text-white"
                        disabled={loading}
                    >
                        {loading ? "Sending..." : "Send OTP"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordModal;
