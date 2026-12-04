"use client";
import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, ImagePlus, MessageCircle, Trash2, X } from "lucide-react";
import { Doodle } from "@/components/doodle";
import { Avatar } from "@/components/avatar";
import { Photo } from "@/components/photo";
import { UploadStatus, type UploadStep } from "@/components/upload-status";
import { uploadPhoto } from "@/lib/upload-photo";
import {
  createPostAction,
  toggleReactionAction,
  addCommentAction,
  deleteCommentAction,
  deletePostAction,
} from "@/app/actions";

/** Resize and re-encode in the browser: keeps uploads small and strips camera metadata such as GPS. */
async function preparePhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot prepare photos.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error("That photo could not be prepared.");
  return blob;
}

export function PostComposer({
  recipes,
}: {
  recipes: { id: string; name: string }[];
}) {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [caption, setCaption] = useState("");
  const [recipeId, setRecipeId] = useState("");
  const [message, setMessage] = useState("");
  // Plain state rather than a transition, so each step shows as it happens.
  const [step, setStep] = useState<UploadStep | null>(null);
  const pending = step !== null;
  const router = useRouter();

  // Lets go of the preview when it is replaced, or when the page is left.
  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function choose(next: File | null) {
    setFile(next);
    setPreview(next ? URL.createObjectURL(next) : "");
    setMessage("");
  }

  async function post(photo: File) {
    setMessage("");
    setStep({ name: "preparing" });
    try {
      const prepared = await preparePhoto(photo);
      setStep({ name: "uploading", percent: 0 });
      const upload = await uploadPhoto("/api/uploads", prepared, (percent) =>
        setStep({ name: "uploading", percent }),
      );
      if (!upload.id) {
        setMessage(upload.message || "The photo could not be uploaded.");
        setStep(null);
        return;
      }
      setStep({ name: "posting" });
      const result = await createPostAction({
        imageId: upload.id,
        content: caption,
        recipeId,
      });
      if (!result.ok) {
        setMessage(result.message);
        setStep(null);
        return;
      }
      // Back to the Feed, where the new post is now at the top. The indicator
      // stays up until this page is gone, so nothing can be sent twice.
      router.push("/feed");
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : "Something went wrong. Try again.",
      );
      setStep(null);
    }
  }

  return (
    <form
      className="composer"
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        if (file && !pending) post(file);
      }}
    >
      {preview ? (
        <div className="composer-preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Preview of your photo" />
          {step ? (
            <UploadStatus step={step} />
          ) : (
            <button
              type="button"
              className="icon-button"
              aria-label="Remove photo"
              onClick={() => {
                choose(null);
                if (input.current) input.current.value = "";
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
      ) : (
        <label className="photo-drop">
          <ImagePlus size={26} />
          <span>Add a photo</span>
          <small>JPEG, PNG or WebP</small>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => choose(e.target.files?.[0] ?? null)}
          />
        </label>
      )}
      <textarea
        rows={2}
        maxLength={1000}
        placeholder="Say something about it (optional)"
        aria-label="Caption"
        value={caption}
        disabled={pending}
        onChange={(e) => setCaption(e.target.value)}
      />
      <div className="composer-row">
        <select
          aria-label="Cookbook recipe"
          value={recipeId}
          disabled={pending}
          onChange={(e) => setRecipeId(e.target.value)}
        >
          <option value="">No recipe</option>
          {recipes.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <button className="button" disabled={pending || !file}>
          {pending && <span className="spinner" aria-hidden="true" />}
          {pending ? "Posting…" : "Post"}
        </button>
      </div>
      <p role="status" className="form-message">
        {message}
      </p>
    </form>
  );
}

export type FeedPost = {
  id: string;
  authorId: string;
  authorImage: string | null;
  authorName: string;
  when: string;
  content: string;
  imageId: string | null;
  recipeId: string | null;
  recipeName: string | null;
  likeCount: number;
  liked: boolean;
  canDelete: boolean;
  comments: {
    id: string;
    authorId: string;
    authorImage: string | null;
    authorName: string;
    content: string;
    when: string;
    canDelete: boolean;
  }[];
};

export function PostCard({
  post,
  viewerId,
}: {
  post: FeedPost;
  /** Left out for visitors, who can read but not join in. */
  viewerId?: string;
}) {
  const [liked, setLiked] = useState(post.liked);
  const [likes, setLikes] = useState(post.likeCount);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  const router = useRouter();
  const [comments, addOptimisticComment] = useOptimistic(
    post.comments,
    (current, next: FeedPost["comments"][number]) => [...current, next],
  );

  function like() {
    if (!viewerId) return router.push("/auth");
    const next = !liked;
    setLiked(next);
    setLikes((n) => n + (next ? 1 : -1));
    start(async () => {
      const result = await toggleReactionAction(post.id);
      if (!result.ok) {
        setLiked(!next);
        setLikes((n) => n + (next ? -1 : 1));
        setMessage(result.message);
      }
    });
  }

  return (
    <article className="post-card">
      <header className="post-head">
        <Link
          href={`/people/${post.authorId}`}
          aria-label={`${post.authorName}'s profile`}
        >
          <Avatar name={post.authorName} src={post.authorImage} />
        </Link>
        <div>
          <Link href={`/people/${post.authorId}`} className="person-link">
            <strong>{post.authorName}</strong>
          </Link>
          <small>{post.when}</small>
        </div>
        {post.canDelete && (
          <button
            className="icon-button post-delete"
            aria-label="Delete post"
            disabled={pending}
            onClick={() => {
              if (!window.confirm("Delete this post?")) return;
              start(async () => {
                const result = await deletePostAction(post.id);
                if (!result.ok) setMessage(result.message);
              });
            }}
          >
            <Trash2 size={17} />
          </button>
        )}
      </header>
      {post.imageId && (
        <Photo
          className="post-photo"
          src={`/api/images/${post.imageId}`}
          alt={post.content || `A dish shared by ${post.authorName}`}
          lazy
        />
      )}
      {post.recipeId && post.recipeName && (
        <Link href={`/recipes/${post.recipeId}`} className="recipe-chip">
          <BookOpen size={15} /> {post.recipeName}
        </Link>
      )}
      {post.content && <p className="post-text">{post.content}</p>}
      <div className="post-actions">
        <button
          className="like-button"
          aria-pressed={liked}
          onClick={like}
          disabled={pending}
        >
          <Doodle name={liked ? "heart-filled" : "heart"} size={26} />
          <span>{likes}</span>
          <span className="visually-hidden">{likes === 1 ? "like" : "likes"}</span>
        </button>
        <span className="comment-count">
          <MessageCircle size={18} /> {comments.length}
          <span className="visually-hidden">comments</span>
        </span>
      </div>
      {comments.length > 0 && (
        <ul className="comment-list">
          {comments.map((c) => (
            <li key={c.id}>
              <Link
                href={`/people/${c.authorId}`}
                aria-label={`${c.authorName}'s profile`}
              >
                <Avatar name={c.authorName} src={c.authorImage} size={32} />
              </Link>
              <div>
                <p>
                  <Link href={`/people/${c.authorId}`} className="person-link">
                    <strong>{c.authorName}</strong>
                  </Link>{" "}
                  {c.content}
                </p>
                <small>{c.when}</small>
              </div>
              {c.canDelete && (
                <button
                  className="comment-delete"
                  aria-label="Delete comment"
                  onClick={() =>
                    start(async () => {
                      const result = await deleteCommentAction(c.id);
                      if (!result.ok) setMessage(result.message);
                    })
                  }
                >
                  <X size={14} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      {viewerId && (
        <form
          className="comment-form"
          onSubmit={(event) => {
            event.preventDefault();
            const text = comment.trim();
            if (!text) return;
            setMessage("");
            setComment("");
            start(async () => {
              addOptimisticComment({
                id: `pending-${Date.now()}`,
                authorId: viewerId,
                authorImage: null,
                authorName: "You",
                content: text,
                when: "Just now",
                canDelete: false,
              });
              const result = await addCommentAction(post.id, text);
              if (!result.ok) {
                setMessage(result.message);
                setComment(text);
              }
            });
          }}
        >
          <input
            aria-label="Add a comment"
            placeholder="Add a comment"
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button className="button button-small" disabled={pending || !comment.trim()}>
            Send
          </button>
        </form>
      )}
      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}
    </article>
  );
}
