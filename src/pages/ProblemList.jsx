import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import {
  BookOpen,
  Filter,
  Search,
  ArrowUpRight,
  Sparkles,
  CircleSlash,
  RotateCcw,
  ChevronDown
} from 'lucide-react'

export default function ProblemList() {
  const [filters, setFilters] = useState({
    difficulty: '',
    search: ''
  })

  const {
    data: problems = [],
    isLoading,
    error,
    refetch,
    isFetching
  } = useQuery({
    queryKey: ['problems', filters.difficulty],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (filters.difficulty) params.append('difficulty', filters.difficulty)

      const queryString = params.toString()
      const { data } = await api.get(`/problems${queryString ? `?${queryString}` : ''}`)

      console.log('📋 Backend problems data:', data)
      return Array.isArray(data) ? data : []
    },
    placeholderData: (previousData) => previousData
  })

  const filteredProblems = useMemo(() => {
    const searchValue = filters.search.trim().toLowerCase()
    if (!searchValue) return problems

    return problems.filter((problem) => {
      const title = problem.title?.toLowerCase() || ''
      const slug = problem.slug?.toLowerCase() || ''
      const description = problem.description?.toLowerCase() || ''

      return (
        title.includes(searchValue) ||
        slug.includes(searchValue) ||
        description.includes(searchValue)
      )
    })
  }, [problems, filters.search])

  const difficultyCount = useMemo(() => {
    return {
      easy: problems.filter((p) => p.difficulty === 'Easy').length,
      medium: problems.filter((p) => p.difficulty === 'Medium').length,
      hard: problems.filter((p) => p.difficulty === 'Hard').length
    }
  }, [problems])

  const difficultyStyles = {
    Easy: 'bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20',
    Medium: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-400/20',
    Hard: 'bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20'
  }

  const difficultyDotStyles = {
    Easy: 'bg-emerald-400',
    Medium: 'bg-amber-400',
    Hard: 'bg-rose-400'
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="w-full max-w-lg rounded-3xl border border-red-500/20 bg-white/[0.04] p-8 text-center shadow-2xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 ring-1 ring-red-400/20">
            <CircleSlash className="h-8 w-8 text-red-300" />
          </div>

          <h2 className="text-2xl font-bold text-white">Failed to load problems</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Something went wrong while loading the AlgoLens problem set.
          </p>
          <p className="mt-2 text-sm text-slate-500">{error.message}</p>

          <button
            onClick={() => refetch()}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <RotateCcw className="h-4 w-4" />
            Retry loading
          </button>
        </div>
      </div>
    )
  }

  if (isLoading && !problems.length) return <LoadingSpinner />

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 text-white shadow-2xl sm:p-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-8 top-8 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.10),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.08),transparent_26%)]" />
        </div>

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-300">
              <Sparkles className="h-4 w-4" />
              AlgoLens Problem Library
            </div>

            <div className="flex items-start gap-4">
              <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex">
                <BookOpen className="h-8 w-8 text-emerald-300" />
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Explore the problem set
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                  Practice across difficulty levels, sharpen core problem-solving patterns,
                  and move through a cleaner coding workflow inside AlgoLens.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Total</p>
              <p className="mt-2 text-2xl font-bold text-white">{problems.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Easy</p>
              <p className="mt-2 text-2xl font-bold text-emerald-300">{difficultyCount.easy}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Medium+</p>
              <p className="mt-2 text-2xl font-bold text-cyan-300">
                {difficultyCount.medium + difficultyCount.hard}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 shadow-xl sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Search className="h-5 w-5" />
              </span>

              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
                placeholder="Search by title, slug, or description"
                className="block h-12 w-full rounded-2xl border border-white/10 bg-slate-950/80 pl-12 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-emerald-400/30 focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <div className="relative w-full sm:w-[220px]">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Filter className="h-4 w-4" />
              </span>

              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
                <ChevronDown className="h-4 w-4" />
              </span>

              <select
                value={filters.difficulty}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, difficulty: e.target.value }))
                }
                className="block h-12 w-full appearance-none rounded-2xl border border-white/10 bg-slate-950/80 pl-11 pr-10 text-sm text-white outline-none transition-all duration-200 focus:border-emerald-400/30 focus:ring-4 focus:ring-emerald-500/10"
              >
                <option value="">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setFilters({ difficulty: '', search: '' })}
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-slate-300 transition-all duration-200 hover:bg-white/[0.08] hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>

            <div className="inline-flex h-12 items-center rounded-2xl border border-white/10 bg-slate-950/70 px-4 text-sm text-slate-400">
              {isFetching ? 'Updating...' : `${filteredProblems.length} visible`}
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {filteredProblems.length === 0 ? (
          <div className="col-span-full rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] px-6 py-20 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5">
              <BookOpen className="h-8 w-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-white">No problems found</h3>
            <p className="mt-2 text-sm text-slate-400">
              Try adjusting your search or difficulty filter.
            </p>
          </div>
        ) : (
          filteredProblems.map((problem) => (
            <Link
              key={problem.id}
              to={`/problems/${problem.id}`}
              className="group relative block rounded-[28px] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/20"
            >
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-emerald-500/0 via-cyan-500/0 to-white/[0.02] opacity-0 blur-xl transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />

              <div className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-6 shadow-[0_12px_40px_rgba(2,6,23,0.28)] transition-all duration-300 will-change-transform group-hover:-translate-y-2 group-hover:scale-[1.01] group-hover:border-emerald-400/20 group-hover:shadow-[0_22px_60px_rgba(2,6,23,0.42)] group-focus-visible:-translate-y-2">
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        difficultyStyles[problem.difficulty] || 'bg-white/10 text-slate-300 ring-1 ring-white/10'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          difficultyDotStyles[problem.difficulty] || 'bg-slate-400'
                        }`}
                      />
                      {problem.difficulty || 'Unrated'}
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-400">
                      #{problem.id || 'N/A'}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-xl font-bold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-emerald-300">
                      {problem.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-cyan-300/90">
                      {problem.slug || 'problem-slug'}
                    </p>
                  </div>

                  <p className="line-clamp-3 flex-1 text-sm leading-7 text-slate-400">
                    {problem.description ||
                      'Open this problem to view the complete prompt, examples, and submission workspace.'}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="text-sm text-slate-500">
                      Open problem workspace
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200 group-hover:translate-x-1">
                      Solve
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </section>
    </div>
  )
}