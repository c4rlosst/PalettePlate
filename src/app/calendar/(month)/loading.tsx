import { StepSkeleton } from "@/components/skeletons";
export default function Loading() {
  return (
    <StepSkeleton
      active="Calendar"
      title="My Calendar"
      back="/"
      backLabel="Back to Home"
    />
  );
}
