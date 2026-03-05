import { FC, useState } from "react";
import Input from "../common/Input";
import { api } from "../../store/api/axios"; // your axios instance

interface Props {
    visible: boolean;
    email: string;
    onClose: () => void;
    onNext: (otp: string) => void; // now it accepts the OTP
}

interface ApiResponse {
    success: boolean;
    message?: string;
    [key: string]: any;
}

const OtpVerificationModal: FC<Props> = ({ visible, email, onClose, onNext }) => {
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const verifyOtp = async () => {
        setError("");
        if (!otp) {
            setError("OTP is required");
            return;
        }

        try {
            setLoading(true);

            const res = await api.post<ApiResponse>(
                "/api/auth/otp/password-reset/verify",
                { email, otp },
                { headers: { skipAuth: "true" } } // skip sending auth token
            );

            if (res.data.success) {
                // OTP verified successfully, proceed to reset password modal
                onNext(otp);
            } else {
                setError(res.data.message || "Invalid OTP");
            }
        } catch (err: any) {
            console.error("OTP Verification Error:", err.response?.data || err.message);
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
                <h2 className="text-xl font-semibold mb-4">Verify OTP</h2>
                <p className="mb-2 text-gray-500">Enter the OTP sent to {email}</p>

                <Input
                    label="OTP"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    error={error}
                />

                <div className="flex justify-end gap-2 mt-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded bg-gray-200"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={verifyOtp}
                        className="px-4 py-2 rounded bg-primary text-white"
                        disabled={loading}
                    >
                        {loading ? "Verifying..." : "Verify"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OtpVerificationModal;
