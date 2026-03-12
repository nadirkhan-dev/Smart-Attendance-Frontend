import type { ReactElement } from "react";
import {
	Mail,
	Lock,
	Eye,
	EyeOff,
	User,
	Hash,
	Building2,
	ArrowLeft,
	ArrowRight,
} from "lucide-react";

export const EmailIcon = (): ReactElement => <Mail className="w-5 h-5" />;
export const PasswordIcon = (): ReactElement => <Lock className="w-5 h-5" />;
export const EyeIcon = (): ReactElement => <Eye className="w-5 h-5" />;
export const EyeOffIcon = (): ReactElement => <EyeOff className="w-5 h-5" />;

export const UserIcon = (): ReactElement => (
	<User className="w-5 h-5 text-medium" />
);
export const HashIcon = (): ReactElement => (
	<Hash className="w-5 h-5 text-medium" />
);
export const BuildingIcon = (): ReactElement => (
	<Building2 className="w-5 h-5 text-medium" />
);
export const ArrowLeftIcon = (): ReactElement => (
	<ArrowLeft className="w-4 h-4" />
);
export const ArrowRightIcon = (): ReactElement => (
	<ArrowRight className="w-4 h-4" />
);
