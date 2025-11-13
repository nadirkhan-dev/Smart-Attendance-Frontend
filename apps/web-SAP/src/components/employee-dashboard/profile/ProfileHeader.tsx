import { Edit2, User } from 'lucide-react';
import Button from '../../common/Button';

interface Props {
    name: string;
    title: string;
    department: string;
}

export default function ProfileHeader({ name, title, department }: Props) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
                <div className="w-26 h-26 bg-gray-100 rounded-xl flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">{name}</h2>
                    <p className="text-sm text-gray-600">
                        {title} · {department}
                    </p>
                    <Button variant="secondary" className="mt-3 px-3 py-1.5 text-sm" >
                        <Edit2 className="w-4 h-4" />
                        Edit Profile
                    </Button>
                </div>

            </div>

        </div>
    );
}