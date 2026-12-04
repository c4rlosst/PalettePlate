import { StepSkeleton } from "@/components/skeletons";
export default function Loading() {
  return (
    <StepSkeleton
      active="Log meal"
      title="Today I ate.."
      back="/"
      backLabel="Back to Home"
    />
  );
}
