import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { parseTokenFragment } from '@/lib/auth/discord';
import { useSession } from '@/stores/session';
import { usePrApiToken } from '@/stores/prApiToken';
import { useTeams } from '@/stores/teams';
import { prapi, exchangeWebAuthSession } from '@/lib/prapi/client';
import { Spinner } from '@/components/ui/Spinner';

export default function Callback() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Finish old Discord redirects already in flight during a rollout.
    const legacy = parseTokenFragment(window.location.hash);
    const url = new URL(window.location.href);
    if (url.searchParams.has('sso_token')) {
      url.searchParams.delete('sso_token');
      window.history.replaceState(window.history.state, '', url);
    }
    const session = legacy ? prapi.exchangeDiscordToken(legacy.accessToken) : exchangeWebAuthSession();
    let active = true;
    session
      .then(async (result) => {
        if (!active) return;
        useSession.getState().setSession({
          id: result.discord_id,
          username: result.username,
          avatar: result.avatar,
          expiresAt: Date.now() + 24 * 60 * 60 * 1000,
        });
        usePrApiToken.getState().setToken(result.token, result.is_admin);
        if (result.is_admin) {
          navigate('/dashboard', { replace: true });
          return;
        }
        try {
          await useTeams.getState().refresh(result.discord_id, null, result.token);
          if (!active) return;
          const isManager = useTeams.getState().teams.some((t) => t.managerDiscordId === result.discord_id);
          navigate(isManager ? '/my-team' : '/no-access', { replace: true });
        } catch {
          if (active) navigate('/no-access', { replace: true });
        }
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : String(err));
      });
    return () => { active = false; };
  }, [navigate]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3">
      {error ? (
        <>
          <p role="alert" className="text-danger text-sm">{error}</p>
          <a href="/connexion" className="text-accent underline">Se connecter</a>
        </>
      ) : (
        <>
          <Spinner className="h-6 w-6" />
          <p className="text-muted text-sm">Connexion à Résurgence…</p>
        </>
      )}
    </main>
  );
}
