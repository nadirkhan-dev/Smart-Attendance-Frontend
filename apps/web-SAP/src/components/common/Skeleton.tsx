type SkeletonProps = {
	className?: string;
	count?: number;
};

export default function Skeleton({ className = "", count = 1 }: SkeletonProps) {
	return (
		<>
			{Array.from({ length: count }).map((_, index) => (
				<div
					key={index}
					className={`animate-pulse bg-gray-200 dark:bg-muted rounded-md ${className}`}
				/>
			))}
		</>
	);
}
