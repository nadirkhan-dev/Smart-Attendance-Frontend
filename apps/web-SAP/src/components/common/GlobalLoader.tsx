import { useLoaderStore } from "../../store/ui/loader.store";

export default function GlobalLoader() {
    const loading = useLoaderStore((s) => s.loading);

    if (!loading) return null;

    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
        </div>
    );
}
