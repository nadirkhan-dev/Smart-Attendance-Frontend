import type { FunctionComponent } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "@tanstack/react-router";
import type { TanstackRouter } from "./main";
import { useAuthInit } from "./store/auth/useAuthInit";
import { Toaster } from "react-hot-toast";
import GlobalLoader from "./components/common/GlobalLoader";

const queryClient = new QueryClient();

type AppProps = { router: TanstackRouter };

const App: FunctionComponent<AppProps> = ({ router }) => {
	useAuthInit();

	return (
		<QueryClientProvider client={queryClient}>
			<GlobalLoader />
			<Toaster />
			<RouterProvider router={router} />

			<ReactQueryDevtools initialIsOpen={false} position="bottom" />
		</QueryClientProvider>
	);
};

export default App;
