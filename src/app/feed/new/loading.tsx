import { StepSkeleton } from "@/components/skeletons";
export default function Loading() {
  return (
    <StepSkeleton
      active="Feed"
      title="Post a meal"
      back="/feed"
      backLabel="Back to Feed"
    />
  );
}
