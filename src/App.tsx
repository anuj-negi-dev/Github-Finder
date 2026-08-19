import { useState } from "react";
import StatRow from "./components/StatRow";

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  company: string | null;
  created_at: string;
}

function App() {
  const [username, setUsername] = useState<string>("");
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = username.trim();
    if (!query) return;

    setLoading(true);
    setError(null);
    setProfile(null);

    try {
      const res = await fetch(`https://api.github.com/users/${query}`);
      if (!res.ok) {
        throw new Error(
          res.status === 404
            ? `user not found: ${query}`
            : `request failed (${res.status})`,
        );
      }
      const profile = await res.json();
      setProfile(profile);
    } catch (error) {
      if (error instanceof Error) setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4 py-8">
      <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/60 border-b border-slate-800">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          <span className="ml-2 font-mono text-xs text-slate-500 tracking-wide">
            profile-finder — zsh
          </span>
        </div>

        <div className="px-5 pt-5 pb-6">
          {/* prompt / search row */}
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 font-mono"
          >
            <span className="text-amber-400 text-sm font-semibold whitespace-nowrap">
              gh-find ~$
            </span>
            <div className="flex-1 flex items-center gap-1 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 focus-within:border-amber-400 transition-colors">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="enter a username..."
                autoFocus
                className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-600 outline-none"
              />
              <span className="h-4 w-1.5 bg-amber-400 animate-pulse" />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="whitespace-nowrap rounded-md bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? "..." : "run"}
            </button>
          </form>

          {/* output area */}
          <div className="mt-4 font-mono text-sm">
            {loading && (
              <p className="text-emerald-400">fetching profile data...</p>
            )}

            {error && !loading && (
              <p className="text-red-400 leading-relaxed">
                <span className="text-slate-500">[error]</span> {error}
              </p>
            )}

            {!profile && !loading && !error && (
              <p className="text-slate-600 text-xs">
                # try "torvalds", or your own username
              </p>
            )}

            {profile && !loading && (
              <div className="flex gap-4 animate-in fade-in">
                <img
                  src={profile.avatar_url}
                  alt={profile.login}
                  className="h-18 w-18 rounded-lg border border-slate-800 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap font-sans">
                    <span className="font-semibold text-slate-100 text-base">
                      {profile.name || profile.login}
                    </span>
                    <span className="text-emerald-400 text-sm">
                      @{profile.login}
                    </span>
                  </div>

                  {profile.bio && (
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed font-sans">
                      {profile.bio}
                    </p>
                  )}

                  <dl className="mt-3 pt-3 border-t border-dashed border-slate-800 space-y-1">
                    <StatRow label="repos" value={profile.public_repos} />
                    <StatRow label="followers" value={profile.followers} />
                    <StatRow label="following" value={profile.following} />
                    {profile.location && (
                      <StatRow label="location" value={profile.location} />
                    )}
                    {profile.company && (
                      <StatRow label="company" value={profile.company} />
                    )}
                    <StatRow
                      label="joined"
                      value={new Date(profile.created_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        },
                      )}
                    />
                  </dl>

                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block text-xs text-amber-400 border-b border-transparent hover:border-amber-400 transition-colors"
                  >
                    → view on github
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
