import type { ReactElement } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export const EmailIcon = (): ReactElement => <Mail className="w-5 h-5" />;
export const PasswordIcon = (): ReactElement => <Lock className="w-5 h-5" />;
export const EyeIcon = (): ReactElement => <Eye className="w-5 h-5" />;
export const EyeOffIcon = (): ReactElement => <EyeOff className="w-5 h-5" />;