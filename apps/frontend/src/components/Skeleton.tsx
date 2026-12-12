type SkeletonProps = {
  className?: string;
};

export const Skeleton = ({ className = "" }: SkeletonProps) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-lg bg-bg-surface-hover ${className}`}
  />
);
