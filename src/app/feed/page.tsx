import Link from "next/link";
import { Camera } from "lucide-react";
import { Shell } from "@/components/shell";
import { Setup } from "@/components/setup";
import { PostCard } from "@/components/feed";
import { PostPlate } from "@/components/plate-menu";
import { currentActor } from "@/server/session";
import { listFeed } from "@/server/feed";
import { toFeedPosts } from "@/server/feed-view";
export const dynamic = "force-dynamic";
export default async function Feed() {
  let actor;
  try {
    actor = await currentActor();
  } catch {
    return (
      <Shell active="Feed">
        <Setup />
      </Shell>
    );
  }
  // Anyone may look; without a verified account there is nothing to press.
  const member = actor?.emailVerified ? actor : null;
  const posts = toFeedPosts(await listFeed(member), member);
  return (
    <Shell active="Feed">
      <div className="feed">
        <div className="page-heading">
          <div>
            <h1>Feed</h1>
            <p>Dishes people made, with the cookbook recipe behind them.</p>
          </div>
        </div>
        {!member && (
          <div className="notice">
            <div>
              <strong>Join the table.</strong>
              <span>Sign in to like, comment and share your own meals.</span>
            </div>
            <Link href="/auth" className="button">
              Get started
            </Link>
          </div>
        )}
        {posts.length ? (
          <div className="post-list">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} viewerId={member?.id} />
            ))}
          </div>
        ) : (
          <div className="empty-meals">
            <span className="empty-icon">
              <Camera size={28} />
            </span>
            <h3>No posts yet.</h3>
            <p>Be the first to share a photo of something you cooked.</p>
          </div>
        )}
        {/* On phones the plate in the bottom bar does this instead. */}
        <PostPlate className="post-float" />
      </div>
    </Shell>
  );
}
