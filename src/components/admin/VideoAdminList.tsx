import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Pencil, Trash2 } from 'lucide-react';
import { type Video } from '@/data/adminStore';
import { useDebounce } from '@/hooks/useDebounce';
import LazyVideo from '@/components/ui/LazyVideo';

interface VideoAdminListProps {
  videos: Video[];
  onEdit: (video: Video) => void;
  onDelete: (video: Video) => void;
}

const ROW_HEIGHT = 120;

const VideoAdminList = memo(function VideoAdminList({ videos, onEdit, onDelete }: VideoAdminListProps) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 250);
  const parentRef = useRef<HTMLDivElement>(null);

  // useMemo prevents filtering work on unrelated renders.
  const filteredVideos = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return videos;

    return videos.filter((video) => {
      return (
        video.title.toLowerCase().includes(q) ||
        (video.category || '').toLowerCase().includes(q) ||
        (video.section || '').toLowerCase().includes(q)
      );
    });
  }, [videos, debouncedQuery]);

  const rowVirtualizer = useVirtualizer({
    count: filteredVideos.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 6,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();
  const totalSize = rowVirtualizer.getTotalSize();

  // useCallback keeps child row handlers stable and avoids unnecessary row rerenders.
  const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  }, []);

  return (
    <div className="space-y-4">
      <input
        value={query}
        onChange={handleInputChange}
        placeholder="Search videos by title, category, or section"
        className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm"
      />

      <div
        ref={parentRef}
        className="h-[560px] overflow-auto rounded-2xl border border-border bg-card"
      >
        <div style={{ height: totalSize, position: 'relative' }}>
          {virtualRows.map((virtualRow) => {
            const video = filteredVideos[virtualRow.index];

            return (
              <div
                key={video.id}
                className="absolute left-0 top-0 w-full border-b border-border px-4 py-3"
                style={{
                  height: virtualRow.size,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-[86px] w-[150px] flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                    <LazyVideo
                      src={video.video_url}
                      poster="/placeholder.svg"
                      className="h-full w-full"
                      aspectRatio="16/9"
                      autoPlay
                      muted
                      loop
                      keepLoaded
                      rootMargin="300px"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{video.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {(video.section || 'unknown').toUpperCase()} · {video.category || 'Uncategorized'}
                    </p>
                    {video.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{video.description}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(video)}
                      className="rounded-lg border border-border p-2 hover:bg-primary hover:text-primary-foreground"
                      aria-label={`Edit ${video.title}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => onDelete(video)}
                      className="rounded-lg border border-border p-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      aria-label={`Delete ${video.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Rendering {filteredVideos.length} of {videos.length} videos with virtualization for faster admin UI performance.
      </p>
    </div>
  );
});

export default VideoAdminList;
