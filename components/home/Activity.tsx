import { GitHubStreak } from "@/components/ui/GitHubStreak";

/** The work is public: the last year of commits, straight from GitHub. */
export function Activity() {
  return (
    <section aria-label="Activity" className="py-4">
      <div className="shell">
        <div data-reveal>
          <GitHubStreak />
        </div>
      </div>
    </section>
  );
}
