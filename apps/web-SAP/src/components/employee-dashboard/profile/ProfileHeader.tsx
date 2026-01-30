import { Edit2, User } from 'lucide-react';
import Button from '../../common/Button';
import { ReactNode } from 'react';

interface Props {
    name: ReactNode;
    title: string;
    department: string;
    isEditing?: boolean;
    onEditClick?: () => void;
}

export default function ProfileHeader({
    name,
    title,
    department,
    isEditing,
    onEditClick,
}: Props) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                    <User className="w-8 h-8 text-gray-400" />
                </div>

                {/* Info */}
                <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-gray-900 truncate">
                        {name}
                    </h2>
                    <p className="text-sm text-gray-600">
                        {title} · {department}
                    </p>

                    {!isEditing && (
                        <Button
                            variant="secondary"
                            className="mt-3 px-3 py-1.5 text-sm"
                            onClick={onEditClick}
                        >
                            <Edit2 className="w-4 h-4" />
                            Edit Profile
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
