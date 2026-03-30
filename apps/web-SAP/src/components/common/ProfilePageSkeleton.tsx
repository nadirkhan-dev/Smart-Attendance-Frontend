import Skeleton from "./Skeleton";

export default function ProfilePageSkeleton() {
	return (
		<div className="min-h-screen bg-gray-50" aria-busy="true">
			<div className="space-y-6">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="space-y-2">
						<Skeleton className="h-6 w-28" />
						<Skeleton className="h-4 w-56" />
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
					<div className="lg:col-span-2">
						<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
							<div className="flex items-center gap-4">
								<Skeleton className="h-16 w-16 rounded-full" />
								<div className="min-w-0 space-y-2">
									<Skeleton className="h-5 w-44" />
									<Skeleton className="h-4 w-32" />
								</div>
							</div>

							<div className="mt-6">
								<Skeleton className="h-10 w-full sm:w-36 rounded-xl" />
							</div>

							<div className="border-t border-gray-100 my-6" />

							<div className="space-y-4">
								<Skeleton className="h-4 w-44" />
								<div className="space-y-3">
									{Array.from({ length: 3 }).map((_, index) => (
										<div key={index} className="flex items-center gap-3">
											<Skeleton className="h-8 w-8 rounded-xl" />
											<div className="flex-1 min-w-0 space-y-2">
												<Skeleton className="h-3 w-20" />
												<Skeleton className="h-4 w-64 max-w-[70vw]" />
											</div>
										</div>
									))}
								</div>
							</div>

							<div className="border-t border-gray-100 my-6" />

							<div className="space-y-4">
								<Skeleton className="h-4 w-44" />
								<div className="space-y-3">
									{Array.from({ length: 2 }).map((_, index) => (
										<div key={index} className="flex items-center gap-3">
											<Skeleton className="h-8 w-8 rounded-xl" />
											<div className="flex-1 min-w-0 space-y-2">
												<Skeleton className="h-3 w-24" />
												<Skeleton className="h-4 w-56 max-w-[70vw]" />
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>

					<div className="space-y-6">
						<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
							<Skeleton className="h-4 w-24 mb-4" />
							<div className="space-y-3">
								<Skeleton className="h-10 w-full rounded-xl" />
								<Skeleton className="h-10 w-full rounded-xl" />
							</div>
						</div>

						<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
							<Skeleton className="h-4 w-24 mb-4" />
							<Skeleton className="h-12 w-full rounded-xl" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

