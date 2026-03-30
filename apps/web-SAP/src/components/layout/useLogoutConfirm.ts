import { useCallback, useState } from "react";
import { useLogoutMutation } from "../../store/auth/auth.hooks";
import { useAuthStore } from "../../store/auth/auth.store";

export function useLogoutConfirm(onAfterClose?: () => void) {
	const logoutMutation = useLogoutMutation();
	const [open, setOpen] = useState(false);

	const close = useCallback(() => {
		setOpen(false);
		onAfterClose?.();
	}, [onAfterClose]);

	const openConfirm = useCallback(() => {
		setOpen(true);
	}, []);

	const confirm = useCallback(() => {
		setOpen(false);
		// Clear local session immediately (don’t rely on network).
		try {
			useAuthStore.getState().clearSession();
		} catch {
			// ignore
		}
		logoutMutation.mutate();
		onAfterClose?.();
	}, [logoutMutation, onAfterClose]);

	return {
		open,
		openConfirm,
		close,
		confirm,
		isPending: logoutMutation.isPending,
	};
}

