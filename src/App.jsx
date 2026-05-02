import { Routes, Route, Navigate, Link, NavLink } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import {
  TerminalSquare,
  LayoutDashboard,
  Code2,
  LogOut,
  ChevronRight
} from 'lucide-react'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProblemList from './pages/ProblemList'
import ProblemDetail from './pages/ProblemDetail'
import Submission from './pages/Submission'
import Home from './pages/Home'
import ProblemWorkspace from './pages/ProblemWorkspace'


function LoadingScreen() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-lg shadow-emerald-950/20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-400/30 border-t-emerald-400" />
          </div>
          <h2 className="text-lg font-semibold text-white">Loading AlgoLens</h2>
          <p className="mt-2 text-sm text-slate-400">
            Preparing your workspace...
          </p>
        </div>
      </div>
    </div>
  )
}

function AppNavbar({ user, logout }) {
  const navLinkClass = ({ isActive }) =>
    [
      'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200',
      isActive
        ? 'bg-white text-slate-950 shadow-sm'
        : 'text-slate-300 hover:bg-white/5 hover:text-white'
    ].join(' ')

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[78px] items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4 lg:gap-6">
            <Link to="/" className="group inline-flex shrink-0 items-center gap-3">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/15 to-cyan-500/10 text-emerald-300 shadow-lg shadow-emerald-950/30 transition-transform duration-200 group-hover:scale-[1.02]">
                <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_45%)]" />
                <TerminalSquare className="relative h-5 w-5" />
              </div>

              <div className="hidden leading-tight sm:block">
                <p className="text-[15px] font-semibold tracking-tight text-white">
                  AlgoLens
                </p>
                <p className="text-xs text-slate-400">
                  Code. Analyze. Improve.
                </p>
              </div>
            </Link>

            <nav className="hidden md:flex">
              <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 shadow-inner shadow-black/10">
                <NavLink to="/" end className={navLinkClass}>
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </NavLink>

                <NavLink to="/problems" className={navLinkClass}>
                  <Code2 className="h-4 w-4" />
                  Problems
                </NavLink>
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 md:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                <span className="text-sm font-semibold text-white">
                  {user?.username?.charAt(0)?.toUpperCase() || 'A'}
                </span>
              </div>

              <div className="leading-tight">
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  Workspace
                </p>
                <p className="max-w-[160px] truncate text-sm font-semibold text-white">
                  {user?.username}
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-red-400/20 hover:bg-red-500/10 hover:text-red-200"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        <div className="pb-4 md:hidden">
          <nav className="flex gap-2 overflow-x-auto">
            <div className="flex min-w-max items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5">
              <NavLink to="/" end className={navLinkClass}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </NavLink>

              <NavLink to="/problems" className={navLinkClass}>
                <Code2 className="h-4 w-4" />
                Problems
              </NavLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

function AppShellHeader({ user }) {
  // return (
  //   <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 lg:flex-row lg:items-end lg:justify-between">
  //     <div>
  //       <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
  //         <TerminalSquare className="h-3.5 w-3.5" />
  //         AlgoLens Workspace
  //       </div>

  //       <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
  //         Welcome back, {user?.username}
  //       </h1>

  //       <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
  //         Continue solving problems, review recent submissions, and build stronger coding consistency.
  //       </p>
  //     </div>

  //     <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
  //       <span className="font-medium text-white">Focused coding mode</span>
  //       <ChevronRight className="h-4 w-4 text-slate-500" />
  //     </div>
  //   </div>
  // )
}

function AuthenticatedLayout({ user, logout }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.06),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/[0.03] to-transparent" />

      <AppNavbar user={user} logout={logout} />

      <main className="relative z-10">
        <Routes>
          <Route
            path="/"
            element={
              <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                <AppShellHeader user={user} />
                <Dashboard />
              </div>
            }
          />

          <Route
            path="/problems"
            element={
              <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                <AppShellHeader user={user} />
                <ProblemList />
              </div>
            }
          />

          <Route
            path="/problems/:id"
            element={<ProblemWorkspace />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

function AppContent() {
  const { user, loading, logout } = useAuth()

  console.log('🚀 AppContent - user:', user?.username, 'loading:', loading)

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <>
      {user ? (
        <AuthenticatedLayout user={user} logout={logout} />
      ) : (
        <PublicLayout />
      )}

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0f172a',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px',
            padding: '14px 16px'
          }
        }}
      />
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App