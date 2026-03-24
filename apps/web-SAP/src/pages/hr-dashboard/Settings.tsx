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
	const disabledItems = menuItems.filter((item) => !item.section);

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
		<div className="flex flex-col lg:flex-row gap-4 lg:gap-8 h-full min-h-0">
			<aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-gray-200 pb-4 lg:pb-0 lg:pr-4 min-h-0">
				<div className="px-0">
					<h2 className="text-lg font-semibold text-gray-900 mb-1">Settings</h2>
					<p className="text-sm text-gray-600 mb-4 lg:mb-6">
						Manage workspace configuration
					</p>
				</div>

				{/* Mobile: section switcher */}
				<div className="lg:hidden">
					<div className="grid grid-cols-2 gap-2">
						<button
							type="button"
							onClick={() => openSection("profile")}
							className={`cursor-pointer px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
								section === "profile"
									? "bg-gray-900 text-white"
									: "bg-gray-100 text-gray-700 hover:bg-gray-200"
							}`}
						>
							My Profile
						</button>
						<button
							type="button"
							onClick={() => openSection("workspace")}
							className={`cursor-pointer px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
								section === "workspace"
									? "bg-gray-900 text-white"
									: "bg-gray-100 text-gray-700 hover:bg-gray-200"
							}`}
						>
							Workplace
						</button>
					</div>

					{/* Mobile: disabled shortcuts */}
					{disabledItems.length > 0 && (
						<div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
							{disabledItems.map((item, index) => (
								<button
									key={`${item.label}-${index}`}
									type="button"
									disabled
									className="flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm text-gray-400 bg-gray-50 border border-gray-200 cursor-not-allowed"
								>
									<item.icon className="w-4 h-4 shrink-0" />
									<span className="font-medium leading-tight">
										{item.label}
									</span>
								</button>
							))}
						</div>
					)}
				</div>

				{/* Desktop: full menu */}
				<nav className="hidden lg:block space-y-1 min-h-0 overflow-y-auto pr-1">
					{menuItems.map((item, index) =>
						item.section ? (
							<button
								key={index}
								type="button"
								onClick={() => openSection(item.section)}
								className={`cursor-pointer w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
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
						<div className="p-4 sm:p-6 lg:p-8 rounded-2xl">
							<Profile embedded />
						</div>
					</div>
				) : (
					<div className="p-4 sm:p-6 lg:p-8 rounded-2xl">
						<div className="mb-6 lg:mb-8">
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
