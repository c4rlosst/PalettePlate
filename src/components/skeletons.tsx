import { Shell } from "./shell";
import { PageTop } from "./page-top";

/** One shimmering bar, circle or block. */
export function Bone({
  w = "100%",
  h = 16,
  r,
  ratio,
}: {
  w?: number | string;
  h?: number | string;
  r?: number | string;
  /** Shapes that keep their proportions take this instead of a height. */
  ratio?: string;
}) {
  return (
    <span
      className="bone"
      style={{
        width: w,
        height: ratio ? undefined : h,
        aspectRatio: ratio,
        borderRadius: r,
      }}
      aria-hidden="true"
    />
  );
}

/** Tells screen readers what the shimmering shapes mean. */
function Loading() {
  return (
    <p role="status" className="visually-hidden">
      Loading…
    </p>
  );
}

function Heading({ title, text }: { title: string; text: string }) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <Shell>
      <Loading />
      <div className="home">
        <header className="home-head">
          <div>
            <h1>Home</h1>
            <p>A little color, every day.</p>
          </div>
        </header>
        <div className="skeleton-stack home-guest">
          <Bone w="min(290px, 74vw)" ratio="1" r="50%" />
          <div className="skeleton-card" style={{ maxWidth: 400 }}>
            <Bone w="70%" h={22} />
            <Bone w="85%" />
            <Bone h={52} />
          </div>
        </div>
      </div>
    </Shell>
  );
}

function PostSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="post-head">
        <Bone w={42} h={42} r="50%" />
        <div className="skeleton-lines">
          <Bone w={150} h={14} />
          <Bone w={90} h={11} />
        </div>
      </div>
      <Bone ratio="4 / 3" r={22} />
      <Bone w="60%" h={14} />
    </div>
  );
}

export function FeedSkeleton() {
  return (
    <Shell active="Feed">
      <Loading />
      <div className="feed">
        <Heading
          title="Feed"
          text="Dishes people made, with the cookbook recipe behind them."
        />
        <div className="post-list">
          <PostSkeleton />
          <PostSkeleton />
        </div>
      </div>
    </Shell>
  );
}

export function PersonSkeleton() {
  return (
    <Shell active="Feed">
      <Loading />
      <div className="feed">
        <div className="person-head">
          <Bone w={96} h={96} r="50%" />
          <div className="skeleton-lines">
            <Bone w="70%" h={30} />
            <Bone w="50%" h={14} />
          </div>
        </div>
        <div className="post-list">
          <PostSkeleton />
        </div>
      </div>
    </Shell>
  );
}

export function FoodsSkeleton() {
  return (
    <Shell active="Foods">
      <Loading />
      <div className="foods">
        <Heading title="Foods" text="Familiar favorites. A few new discoveries." />
        <div className="skeleton-stack">
          <Bone w="min(560px, 100%)" h={48} />
          <Bone w="min(420px, 100%)" h={56} />
          <ul className="dishes" style={{ width: "100%" }} aria-hidden="true">
            {Array.from({ length: 8 }, (_, n) => (
              <li key={n} className="skeleton-stack" style={{ gap: 10 }}>
                <Bone w="min(150px, 100%)" ratio="1" r="50%" />
                <Bone w={80} h={13} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

export function RecipesSkeleton() {
  return (
    <Shell active="Recipes">
      <Loading />
      <Heading
        title="Recipes"
        text="Filipino dishes with every ingredient and step."
      />
      <div className="recipe-grid">
        {[0, 1, 2].map((n) => (
          <div key={n} className="skeleton-card">
            <Bone w={70} h={14} />
            <Bone w="75%" h={22} />
            <Bone />
            <Bone w="55%" />
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function RecipeSkeleton() {
  return (
    <Shell active="Recipes">
      <Loading />
      <div className="recipe-detail skeleton-lines">
        <Bone w={110} h={14} />
        <Bone w="65%" h={38} />
        <Bone w="90%" />
        <Bone h={180} r={28} />
        <Bone h={180} r={28} />
      </div>
    </Shell>
  );
}

export function ProfileSkeleton() {
  return (
    <Shell active="Profile">
      <Loading />
      <Heading title="Your profile" text="A few details to make this space yours." />
      <div className="skeleton-lines" style={{ maxWidth: 560 }}>
        <div className="skeleton-card">
          <div className="post-head">
            <Bone w={88} h={88} r="50%" />
            <div className="skeleton-lines">
              <Bone w="60%" h={20} />
              <Bone w="80%" h={13} />
            </div>
          </div>
        </div>
        <div className="skeleton-card">
          <Bone h={46} r={14} />
          <Bone h={46} r={14} />
          <Bone h={46} r={14} />
        </div>
      </div>
    </Shell>
  );
}

/** The full-screen steps keep their title and back arrow while they load. */
export function StepSkeleton({
  active,
  title,
  back,
  backLabel,
}: {
  active: string;
  title: string;
  back: string;
  backLabel: string;
}) {
  return (
    <Shell active={active} bare>
      <Loading />
      <div className="sheet-page">
        <PageTop title={title} back={back} backLabel={backLabel} />
        <div className="skeleton-lines">
          <Bone h={140} r={22} />
          <Bone h={48} r={14} />
          <Bone h={140} r={22} />
        </div>
      </div>
    </Shell>
  );
}
