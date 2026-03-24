import { useEffect, useRef, useState } from "react";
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
import HrProfile from "./Profile";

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

	const contentRef = useRef<HTMLElement | null>(null);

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
		setSection(next);
		window.location.hash = next;

		// Mobile: auto-scroll to content after switching section
		if (window.innerWidth < 1024) {
			window.requestAnimationFrame(() => {
				contentRef.current?.scrollIntoView({
					behavior: "smooth",
					block: "start",
				});
			});
		}
	};

	return (
		<div className="flex h-full min-h-0 flex-col gap-4 lg:flex-row lg:gap-8">
			<aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-gray-200 pb-4 lg:pb-0 lg:pr-4 min-h-0">
				<div className="px-0">
					<h2 className="text-lg font-semibold text-gray-900 mb-1">Settings</h2>
					<p className="text-sm text-gray-600 mb-4 lg:mb-6">
						Manage workspace configuration
					</p>
				</div>

				{/* Menu (same on mobile + desktop) */}
				<nav className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[40vh] overflow-y-auto pb-1 lg:pb-0 lg:max-h-none lg:flex lg:flex-col lg:gap-1 lg:overflow-y-auto lg:pr-1">
					{menuItems.map((item, index) =>
						item.section ? (
							<button
								key={index}
								type="button"
								onClick={() => openSection(item.section)}
								className={`cursor-pointer w-full inline-flex items-center gap-2 whitespace-nowrap rounded-full text-left transition-colors px-4 h-10 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:gap-3 lg:px-4 lg:py-3 lg:h-auto lg:rounded-lg lg:text-base lg:border-transparent ${
									section === item.section
										? "bg-gray-900 text-white"
										: "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
								}`}
							>
								<item.icon className="w-4 h-4 lg:w-5 lg:h-5" />
								<span className="font-medium">{item.label}</span>
							</button>
						) : (
							<button
								key={index}
								type="button"
								disabled
								className="w-full inline-flex items-center gap-2 whitespace-nowrap rounded-full text-left transition-colors px-4 h-10 text-sm font-medium bg-gray-50 text-gray-400 cursor-not-allowed opacity-80 lg:gap-3 lg:px-4 lg:py-3 lg:h-auto lg:rounded-lg lg:text-base lg:border-transparent"
							>
								<item.icon className="w-4 h-4 lg:w-5 lg:h-5" />
								<span className="font-medium">{item.label}</span>
							</button>
						)
					)}
				</nav>
			</aside>

			<main ref={contentRef} className="flex flex-1 min-h-0 min-w-0 flex-col">
				{section === "profile" ? (
					<div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
						<div className="p-4 pb-24 sm:p-6 sm:pb-6 lg:p-8 lg:pb-8 rounded-2xl">
							<HrProfile />
						</div>
					</div>
				) : (
					<div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
						<div className="p-4 pb-24 sm:p-6 sm:pb-6 lg:p-8 lg:pb-8 rounded-2xl">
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
					</div>
				)}
			</main>
		</div>
	);
}
