export default function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-raised px-4 sm:gap-6 sm:px-6 lg:px-8">
        <p>
            <span className="text-muted">Home</span> &gt; Players
        </p>
        <div className="flex gap-3">
            <div className= "m1-auto flex gap-3">
                <div className= "rounded-lg bg-raised px-4 py-2">Season 2025/2026</div>
                <div className= "hidden rounded-lg bg-raised px-4 py-2 text-muted md:block">
                    Search teams...
                </div>
            </div>
        </div>
    </header>
    );
}