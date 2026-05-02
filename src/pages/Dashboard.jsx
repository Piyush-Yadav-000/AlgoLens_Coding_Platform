import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import {
  Trophy,
  Clock,
  CheckCircle,
  BarChart3,
  Activity,
  ArrowUpRight,
  TerminalSquare,
  Flame,
  XCircle
} from 'lucide-react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [recentSubmissions, setRecentSubmissions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log('Dashboard user:', user)

    if (user && user.username) {
      Promise.all([
        api.get('/users/stats'),
        api.get('/users/submissions')
      ])
        .then(([statsRes, subsRes]) => {
          console.log('✅ Stats loaded:', statsRes.data)
          console.log('✅ Submissions:', subsRes.data?.length)

          setStats(statsRes.data)
          setRecentSubmissions(subsRes.data?.slice(0, 5) || [])
          setLoading(false)
        })
        .catch((err) => {
          console.error('❌ Dashboard API error:', err.response?.data || err.message)
          toast.error('Failed to load dashboard data')
          setLoading(false)
        })
    } else {
      console.log('⏳ No user, skipping API call')
      setLoading(false)
    }
  }, [user])

  if (loading) return <LoadingSpinner />

  const totalSolved = stats?.totalSolved || 0
  const acceptanceRate = stats?.acceptanceRate || 0
  const totalSubmissions = stats?.totalSubmissions || 0
  const acceptedCount = recentSubmissions.filter((s) => s.status === 'AC').length

  const formatSubmissionTime = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
  }

  const statCards = [
    {
      title: 'Problems Solved',
      value: totalSolved,
      icon: CheckCircle,
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-600',
      accent: 'from-emerald-500 to-green-500',
      note: 'Completed successfully'
    },
    {
      title: 'Acceptance Rate',
      value: `${acceptanceRate}%`,
      icon: Trophy,
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-600',
      accent: 'from-blue-500 to-cyan-500',
      note: 'Across all attempts'
    },
    {
      title: 'Total Submissions',
      value: totalSubmissions,
      icon: BarChart3,
      iconBg: 'bg-violet-500/10',
      iconColor: 'text-violet-600',
      accent: 'from-violet-500 to-purple-500',
      note: 'Practice volume'
    }
  ]

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-8 py-10 text-white shadow-2xl">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute -top-10 left-16 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-10 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200">
              <TerminalSquare className="h-4 w-4" />
              AlgoLens Performance Overview
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Welcome back, {user?.username || 'Coder'}.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Track your problem-solving consistency, monitor submission quality,
              and keep moving forward with focused algorithm practice.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:min-w-[460px]">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2 text-slate-300">
                <CheckCircle className="h-4 w-4 text-emerald-300" />
                <span className="text-xs uppercase tracking-[0.18em]">Solved</span>
              </div>
              <p className="text-2xl font-bold text-white">{totalSolved}</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2 text-slate-300">
                <Trophy className="h-4 w-4 text-blue-300" />
                <span className="text-xs uppercase tracking-[0.18em]">Acceptance</span>
              </div>
              <p className="text-2xl font-bold text-white">{acceptanceRate}%</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2 text-slate-300">
                <Flame className="h-4 w-4 text-orange-300" />
                <span className="text-xs uppercase tracking-[0.18em]">Recent AC</span>
              </div>
              <p className="text-2xl font-bold text-white">{acceptedCount}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent}`} />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{card.title}</p>
                  <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
                    {card.value}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500">{card.note}</p>
                </div>

                <div className={`rounded-2xl p-4 ${card.iconBg}`}>
                  <Icon className={`h-8 w-8 ${card.iconColor}`} />
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-600">
                <Activity className="h-4 w-4" />
                Live snapshot
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          )
        })}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Recent activity</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your latest submissions and execution outcomes.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white">
              <Clock className="h-3.5 w-3.5" />
              {recentSubmissions.length} entries
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {recentSubmissions.length > 0 ? (
              recentSubmissions.map((submission) => {
                const isAccepted = submission.status === 'AC'

                return (
                  <div
                    key={submission.id}
                    className="flex flex-col gap-4 p-6 transition-colors duration-200 hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                            isAccepted
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          {isAccepted ? 'Accepted' : 'Wrong Answer'}
                        </span>

                        <span className="text-sm font-semibold text-slate-900">
                          Problem #{submission.problemId}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                        <span>{submission.language || 'Unknown language'}</span>
                        <span>
                          {(Number(submission.cpuTime || 0) * 1000).toFixed(0)}ms
                        </span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-sm font-medium text-slate-700">
                        {formatSubmissionTime(submission.submittedAt)}
                      </p>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="px-6 py-16 text-center sm:px-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                  <Clock className="h-8 w-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  No submissions yet
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Start solving problems on AlgoLens to see your recent activity,
                  execution results, and progress history here.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-100 p-3">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Practice summary</h3>
                <p className="text-sm text-slate-500">Current performance snapshot</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">Solved problems</span>
                  <span className="text-sm font-semibold text-slate-900">{totalSolved}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-emerald-500"
                    style={{ width: `${Math.min(totalSolved, 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">Acceptance rate</span>
                  <span className="text-sm font-semibold text-slate-900">{acceptanceRate}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-blue-500"
                    style={{ width: `${Math.min(acceptanceRate, 100)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">Submission volume</span>
                  <span className="text-sm font-semibold text-slate-900">{totalSubmissions}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="h-2 rounded-full bg-violet-500"
                    style={{ width: `${Math.min(totalSubmissions, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-3">
                <Activity className="h-6 w-6 text-emerald-300" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Submission quality</h3>
                <p className="text-sm text-slate-400">Based on recent activity</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="h-4 w-4 text-emerald-300" />
                  Accepted
                </div>
                <span className="text-lg font-bold">{acceptedCount}</span>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <XCircle className="h-4 w-4 text-rose-300" />
                  Non-accepted
                </div>
                <span className="text-lg font-bold">
                  {Math.max(recentSubmissions.length - acceptedCount, 0)}
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm leading-6 text-slate-300">
                  Consistent practice improves pattern recognition and debugging speed.
                  Keep submitting regularly to build a stronger solving rhythm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}