
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function HomePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* Background glow */}
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[600px] w-[500px] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, #d94678 0%, #792044 35%, transparent 70%)',
        }}
      />

      {/* Navbar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7">

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-bold">
            M
          </div>
          <span className="text-sm font-semibold tracking-wide">
            MERN AUTH
          </span>
        </div>

        <nav className="flex items-center gap-6">
          <span className="hidden text-sm text-white/70 sm:block">
            Welcome, {user?.name || 'User'}
          </span>

          <button
            onClick={handleLogout}
            className="rounded-md border border-white/20 px-5 py-2 text-sm transition hover:border-rose-400 hover:bg-rose-500/10"
          >
            Logout
          </button>
        </nav>
      </header>

      {/* Main welcome section */}
      <main className="relative z-10 flex min-h-[75vh] items-center justify-center px-5">

        <section className="mx-auto max-w-2xl text-center">

          <span className="mb-6 inline-block text-xs font-medium uppercase tracking-[0.35em] text-rose-300">
            Welcome
          </span>

          <h1 className="text-4xl font-light tracking-wide sm:text-6xl md:text-7xl">
            Hello,{' '}
            <span className="font-semibold">
              {user?.name || 'Developer'}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
            Your space is ready. Sign in, explore, and enjoy a simple
            experience built just for you.
          </p>

          <div className="mx-auto mt-9 h-px w-16 bg-rose-400/70" />

        </section>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full px-6 py-6 text-center">
        <p className="text-xs tracking-wide text-white/30">
          © {new Date().getFullYear()} MERN AUTH
        </p>
      </footer>

    </div>
  );
}
