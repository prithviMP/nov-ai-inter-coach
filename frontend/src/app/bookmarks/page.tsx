"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DifficultyBadge, MetaBadge } from "@/components/ui/Badge";
import {
  formatSubtopic,
  listBookmarks,
  toggleBookmark,
  type Bookmark,
} from "@/lib/session-store";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    setBookmarks(listBookmarks());
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-gutter-lg px-gutter-lg py-gutter-xl lg:px-gutter-xl">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
          Bookmarked Questions
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Save questions locally and revisit them anytime in this browser.
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface-card p-gutter-xl text-center">
          <p className="font-body text-body-md text-on-surface-muted">
            No bookmarks yet. Use the bookmark icon on a question card.
          </p>
          <Link href="/practice" className="mt-4 inline-flex text-primary hover:underline">
            Start a practice session
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          {bookmarks.map((bookmark) => (
            <article
              key={bookmark.question.id}
              className="flex flex-col gap-gutter-md rounded-lg border border-border bg-surface-card p-gutter-lg"
            >
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex min-w-0 flex-col gap-1">
                  <h2 className="font-title text-title-md text-on-surface">
                    {bookmark.question.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-gutter-xs">
                    <DifficultyBadge difficulty={bookmark.question.difficulty} />
                    <MetaBadge>{formatSubtopic(bookmark.question.subtopic)}</MetaBadge>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Remove bookmark"
                  onClick={() => {
                    toggleBookmark(bookmark.question);
                    setBookmarks(listBookmarks());
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-secondary text-primary"
                >
                  <Icon name="bookmark" className="text-[20px]" filled />
                </button>
              </header>
              <p className="line-clamp-3 whitespace-pre-wrap font-body text-body-sm text-on-surface-muted">
                {bookmark.question.body_markdown}
              </p>
              <div className="text-on-surface-muted font-label text-label-sm">
                Saved {new Date(bookmark.savedAt).toLocaleString()}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
