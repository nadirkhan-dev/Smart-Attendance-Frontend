import { useEffect, useState } from "react";
import {
	Settings,
	Globe,
	Bell,
	Shield,
	Plug,
	FileText,
	User,
} from "lucide-react";
import DangerZone from "../../components/hr-dashboard/settings/DangerZone";
import Profile from "../employee-dashboard/Profile";

type SettingsSection = "workspace" | "profile";

const menuItems = [
	{ icon: User, label: "Profile", section: "profile" as const },
	{ icon: Settings, label: "Workspace", section: "workspace" as const },
	{ icon: Globe, label: "Geofences", disabled: true },
	{ icon: Bell, label: "Notifications", disabled: true },
	{ icon: Shield, label: "Roles & Permissions", disabled: true },
	{ icon: Plug, label: "Integrations", disabled: true },
	{ icon: FileText, label: "Audit Log", disabled: true },
];

export default function HRSettings() {
	const getSectionFromHash = (hashValue: string): SettingsSection => {
		const hash = hashValue.replace(/^#/, "");
		if (hash === "workspace") return "workspace";
		return "profile";
	};

	const [section, setSection] = useState<SettingsSection>(() => {
		if (typeof window === "undefined") return "workspace";
		return getSectionFromHash(window.location.hash);
	});

	useEffect(() => {
		const initialSection = getSectionFromHash(window.location.hash);
		setSection(initialSection);

		const normalizedHash =
			initialSection === "workspace" ? "#workspace" : "#profile";
		if (window.location.hash !== normalizedHash) {
			window.history.replaceState(
				null,
				"",
				`${window.location.pathname}${window.location.search}${normalizedHash}`
			);
		}

		const onHashChange = () => {
			setSection(getSectionFromHash(window.location.hash));
		};

		window.addEventListener("hashchange", onHashChange);
		return () => window.removeEventListener("hashchange", onHashChange);
	}, []);

	const openSection = (next: SettingsSection) => {
		if (typeof window === "undefined") return;
		window.location.hash = next;
	};

	return (
		<div className="flex gap-8 h-full min-h-0">
			<aside className="w-64 shrink-0 border-r border-gray-200 pr-4">
				<h2 className="text-lg font-semibold text-gray-900 mb-2">Settings</h2>
				<p className="text-sm text-gray-600 mb-6">
					Manage workspace configuration
				</p>
				<nav className="space-y-1">
					{menuItems.map((item, index) =>
						item.section ? (
							<button
								key={index}
								type="button"
								onClick={() => openSection(item.section)}
								className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
									section === item.section
										? "bg-gray-900 text-white"
										: "text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
								}`}
							>
								<item.icon className="w-5 h-5" />
								<span className="font-medium">{item.label}</span>
							</button>
						) : (
							<button
								key={index}
								type="button"
								disabled
								className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors text-gray-400 cursor-not-allowed"
							>
								<item.icon className="w-5 h-5" />
								<span className="font-medium">{item.label}</span>
							</button>
						)
					)}
				</nav>
			</aside>

			<main className="flex-1 min-h-0">
				{section === "profile" ? (
					<div className="h-full overflow-y-auto">
						<div className="p-8 rounded-2xl">
							<Profile embedded />
						</div>
					</div>
				) : (
					<div className="p-8 rounded-2xl">
						<div className="mb-8">
							<h3 className="text-xl font-semibold text-gray-900">
								Workspace Settings
							</h3>
							<p className="text-sm text-gray-600">
								Configure your organization defaults
							</p>
						</div>

						{/* <SettingsForm
								initialData={settings}
								onSave={handleSave}
								onCancel={handleCancel}
						/> */}

						<DangerZone />
					</div>
				)}
			</main>
		</div>
	);
}
