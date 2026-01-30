import { useState } from 'react';
import { Settings, Globe, Bell, Shield, Plug, FileText } from 'lucide-react';
import SettingsForm from '../../components/hr-dashboard/settings/SettingsForm';
import DangerZone from '../../components/hr-dashboard/settings/DangerZone';
import type { WorkspaceSettings } from '../../components/hr-dashboard/types/settingsTypes';
import { initialSettings } from '../../components/hr-dashboard/data/settingsData';

const menuItems = [
    { icon: Settings, label: 'Workspace', active: true },
    { icon: Globe, label: 'Geofences', active: false },
    { icon: Bell, label: 'Notifications', active: false },
    { icon: Shield, label: 'Roles & Permissions', active: false },
    { icon: Plug, label: 'Integrations', active: false },
    { icon: FileText, label: 'Audit Log', active: false },
];

export default function HRSettings() {
    const [settings, setSettings] = useState<WorkspaceSettings>(initialSettings);
    const [savedSettings, setSavedSettings] = useState<WorkspaceSettings>(initialSettings);

    const handleSave = (data: WorkspaceSettings) => {
        setSavedSettings(data);
        setSettings(data);
        console.log('Settings saved:', data);
    };

    const handleCancel = () => {
        setSettings(savedSettings);
    };

    return (
        <div className="flex gap-8">
            <aside className="w-64 border-r border-gray-200 pr-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Settings</h2>
                <p className="text-sm text-gray-600 mb-6">Manage workspace configuration</p>
                <nav className="space-y-1">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${item.active
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            <main className="flex-1 ">
                <div className=" p-8 rounded-2xl ">
                    <div className="mb-8">
                        <h3 className="text-xl font-semibold text-gray-900">Workspace Settings</h3>
                        <p className="text-sm text-gray-600">Configure your organization defaults</p>
                    </div>

                    <SettingsForm
                        initialData={settings}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />

                    <DangerZone />
                </div>
            </main>
        </div>
    );
}