import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQueries, useQueryClient } from '@tanstack/react-query'
import Editor from '@monaco-editor/react'
import api from '../services/api'
import {
  ChevronLeft,
  Play,
  Copy,
  CheckCircle2,
  XCircle,
  RefreshCw,
  FileCode2,
  FileText,
  Database,
  TerminalSquare,
  Sparkles,
  GripVertical,
  RotateCcw,
  Maximize2,
  Minimize2,
  CheckCheck,
  AlertTriangle,
  BarChart3,
  ShieldCheck,
  Wand2
} from 'lucide-react'
import toast from 'react-hot-toast'

const QUALITY_COLORS = {
  excellent: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/20',
  good: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/20',
  average: 'text-amber-300 bg-amber-500/10 border-amber-400/20',
  poor: 'text-rose-300 bg-rose-500/10 border-rose-400/20'
}

function getScoreTone(score) {
  if (score >= 8) return QUALITY_COLORS.excellent
  if (score >= 6) return QUALITY_COLORS.good
  if (score >= 4) return QUALITY_COLORS.average
  return QUALITY_COLORS.poor
}

function ScoreBar({ label, value }) {
  const safeValue = Number(value ?? 0)
  const width = `${Math.max(0, Math.min(100, safeValue * 10))}%`

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm text-slate-300">{label}</span>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${getScoreTone(safeValue)}`}>
          {safeValue.toFixed(1)}/10
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 transition-all duration-700"
          style={{ width }}
        />
      </div>
    </div>
  )
}

function SectionCard({ title, icon: Icon, children, action }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
            <Icon className="h-4 w-4 text-slate-200" />
          </div>
          <h3 className="text-sm font-semibold tracking-wide text-white">{title}</h3>
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function DragHandle({ onMouseDown, orientation = 'vertical' }) {
  return (
    <div
      onMouseDown={onMouseDown}
      className={`group relative flex items-center justify-center ${
        orientation === 'vertical'
          ? 'w-2 cursor-col-resize bg-transparent'
          : 'h-2 cursor-row-resize bg-transparent'
      }`}
    >
      <div
        className={`rounded-full bg-white/10 transition group-hover:bg-emerald-400/60 ${
          orientation === 'vertical' ? 'h-24 w-1' : 'h-1 w-24'
        }`}
      />
      <GripVertical
        className={`pointer-events-none absolute text-slate-500 group-hover:text-emerald-300 ${
          orientation === 'vertical' ? 'h-4 w-4 rotate-0' : 'h-4 w-4 rotate-90'
        }`}
      />
    </div>
  )
}

export default function ProblemWorkspace() {
  const { id } = useParams()
  const queryClient = useQueryClient()

  const [activeLeftTab, setActiveLeftTab] = useState('description')
  const [activeBottomTab, setActiveBottomTab] = useState('result')
  const [language, setLanguage] = useState('java')
  const [code, setCode] = useState('// Loading starter code...')
  const [result, setResult] = useState(null)
  const [quality, setQuality] = useState(null)
  const [isCopied, setIsCopied] = useState(false)
  const [leftWidth, setLeftWidth] = useState(42)
  const [bottomHeight, setBottomHeight] = useState(36)
  const [isFullscreenEditor, setIsFullscreenEditor] = useState(false)

  const workspaceRef = useRef(null)
  const verticalDraggingRef = useRef(false)
  const horizontalDraggingRef = useRef(false)

  const [problemQuery, testCasesQuery] = useQueries({
    queries: [
      {
        queryKey: ['problem', id],
        enabled: !!id,
        queryFn: () => api.get(`/problems/${id}`).then(res => res.data),
        placeholderData: () => queryClient.getQueryData(['problem', id])
      },
      {
        queryKey: ['problemTestCases', id],
        enabled: !!id,
        queryFn: () => api.get(`/problems/${id}/testcases`).then(res => res.data),
        placeholderData: () => queryClient.getQueryData(['problemTestCases', id]) || []
      }
    ]
  })

  const problem = problemQuery.data

  const testCases = useMemo(() => {
    if (!Array.isArray(testCasesQuery.data)) return []
    return testCasesQuery.data.map((tc, index) => {
      let formattedInput = tc.input || '{}'
      try {
        formattedInput = JSON.stringify(JSON.parse(formattedInput), null, 2)
      } catch (_) {}
      return {
        id: tc.id ?? index,
        testName: tc.testName || `Test Case ${index + 1}`,
        input: formattedInput,
        output: tc.expectedOutput
      }
    })
  }, [testCasesQuery.data])

  const examples = useMemo(() => {
    if (!problem?.examplesJson) return []
    try {
      const parsed = JSON.parse(problem.examplesJson)
      return Array.isArray(parsed) ? parsed : []
    } catch (_) {
      return []
    }
  }, [problem?.examplesJson])

  const constraints = useMemo(() => {
    if (!problem?.constraints) return []
    try {
      const parsed = JSON.parse(problem.constraints)
      return Array.isArray(parsed) ? parsed : []
    } catch (_) {
      return String(problem.constraints)
        .split('\n')
        .map(item => item.trim())
        .filter(Boolean)
    }
  }, [problem?.constraints])

  useEffect(() => {
    if (problem?.starterCode) {
      setCode(problem.starterCode)
      setResult(null)
      setQuality(null)
    }
  }, [problem?.starterCode])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!workspaceRef.current) return
      const rect = workspaceRef.current.getBoundingClientRect()

      if (verticalDraggingRef.current) {
        const next = ((e.clientX - rect.left) / rect.width) * 100
        setLeftWidth(Math.max(26, Math.min(62, next)))
      }

      if (horizontalDraggingRef.current) {
        const next = ((rect.bottom - e.clientY) / rect.height) * 100
        setBottomHeight(Math.max(22, Math.min(58, next)))
      }
    }

    const handleMouseUp = () => {
      verticalDraggingRef.current = false
      horizontalDraggingRef.current = false
      document.body.style.userSelect = ''
      document.body.style.cursor = ''
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  const startVerticalDrag = () => {
    verticalDraggingRef.current = true
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'col-resize'
  }

  const startHorizontalDrag = () => {
    horizontalDraggingRef.current = true
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'row-resize'
  }

  const qualityMutation = useMutation({
    mutationFn: () =>
      api.post('/code-quality/score', {
        code,
        language,
        problemId: Number(id)
      }).then(res => res.data),
    onSuccess: (data) => {
      setQuality(data)
      setActiveBottomTab('quality')
      toast.success('Code quality analyzed')
    },
    onError: () => {
      toast.error('Code quality analysis failed')
    }
  })

  const submitMutation = useMutation({
    mutationFn: () =>
      api.post(`/submissions/submit/${id}`, { code, language }).then(res => res.data),
    onSuccess: async (data) => {
      setResult(data)
      setQuality(null)
      setActiveBottomTab('result')
      toast.success(data.status || 'Submission complete')

      if (data.status === 'Accepted') {
        try {
          await qualityMutation.mutateAsync()
        } catch (_) {}
      }
    },
    onError: () => toast.error('Submission failed')
  })

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setIsCopied(true)
      toast.success('Code copied')
      setTimeout(() => setIsCopied(false), 1500)
    } catch (_) {
      toast.error('Failed to copy code')
    }
  }, [code])

  const resetCode = useCallback(() => {
    if (problem?.starterCode) {
      setCode(problem.starterCode)
      setResult(null)
      setQuality(null)
      toast.success('Starter code restored')
    }
  }, [problem?.starterCode])

  const monacoLanguage = {
    java: 'java',
    python: 'python',
    javascript: 'javascript',
    cpp: 'cpp'
  }[language] || 'java'

  const accepted = result?.status === 'Accepted'
  const overallScore = quality?.overallScore ?? 0
  const isRunning = submitMutation.isPending
  const isAnalyzing = qualityMutation.isPending

  if (problemQuery.isLoading && !problem) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07111f] text-slate-200">
        <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
          Loading workspace...
        </div>
      </div>
    )
  }

  if (problemQuery.error) {
    return <div className="p-6 text-red-400">Failed to load problem.</div>
  }

  return (
    <div className="h-[calc(100vh-72px)] overflow-hidden bg-[#07111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.10),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.08),transparent_22%)]" />
      <div className="relative flex h-full flex-col">
        <header className="border-b border-white/10 bg-[#081220]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-4 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <Link
                to="/problems"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10"
              >
                <ChevronLeft className="h-5 w-5" />
              </Link>

              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">
                    AlgoLens Workspace
                  </span>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                    {problem?.difficulty}
                  </span>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                    Problem #{problem?.id}
                  </span>
                </div>
                <h1 className="truncate text-lg font-semibold text-white sm:text-xl">
                  {problem?.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-11 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 outline-none transition hover:bg-white/10"
              >
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="cpp">C++</option>
              </select>

              <button
                onClick={copyCode}
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 transition hover:bg-white/10"
              >
                {isCopied ? <CheckCheck className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                {isCopied ? 'Copied' : 'Copy'}
              </button>

              <button
                onClick={resetCode}
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 transition hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>

              <button
                onClick={() => setIsFullscreenEditor(prev => !prev)}
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-slate-100 transition hover:bg-white/10"
              >
                {isFullscreenEditor ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                {isFullscreenEditor ? 'Exit Focus' : 'Focus'}
              </button>

              <button
                onClick={() => submitMutation.mutate()}
                disabled={isRunning || isAnalyzing}
                className="inline-flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 text-sm font-semibold text-slate-950 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Running
                  </>
                ) : isAnalyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Analyzing
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Run & Submit
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        <div ref={workspaceRef} className="relative mx-auto flex h-[calc(100%-73px)] w-full max-w-[1800px] min-w-0 flex-1 gap-0 p-3">
          {!isFullscreenEditor && (
            <>
              <aside
                className="min-w-0 overflow-hidden rounded-[28px] border border-white/10 bg-[#091526]/90 backdrop-blur-xl"
                style={{ width: `${leftWidth}%` }}
              >
                <div className="flex h-full flex-col">
                  <div className="border-b border-white/10 px-3 pt-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setActiveLeftTab('description')}
                        className={`rounded-2xl px-4 py-2 text-sm transition ${
                          activeLeftTab === 'description'
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <FileText className="mr-2 inline h-4 w-4" />
                        Description
                      </button>
                      <button
                        onClick={() => setActiveLeftTab('testcases')}
                        className={`rounded-2xl px-4 py-2 text-sm transition ${
                          activeLeftTab === 'testcases'
                            ? 'bg-emerald-400 text-slate-950'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <Database className="mr-2 inline h-4 w-4" />
                        Test Cases
                      </button>
                    </div>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto p-4">
                    {activeLeftTab === 'description' && (
                      <div className="space-y-5">
                        <SectionCard title="Problem Brief" icon={FileText}>
                          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                            {problem?.description || 'No description available.'}
                          </p>
                        </SectionCard>

                        <div className="grid gap-4 xl:grid-cols-3">
                          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="text-xs uppercase tracking-[0.18em] text-slate-500">
                              Acceptance
                            </div>
                            <div className="mt-3 text-2xl font-semibold text-emerald-300">
                              {problem?.acceptanceRate ? `${Math.round(problem.acceptanceRate)}%` : 'N/A'}
                            </div>
                          </div>

                          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="text-xs uppercase tracking-[0.18em] text-slate-500">
                              Public Tests
                            </div>
                            <div className="mt-3 text-2xl font-semibold text-cyan-300">
                              {problem?.publicTestCases ?? testCases.length}
                            </div>
                          </div>

                          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="text-xs uppercase tracking-[0.18em] text-slate-500">
                              Signature
                            </div>
                            <div className="mt-3 break-words font-mono text-sm text-slate-200">
                              {problem?.functionSignature || 'N/A'}
                            </div>
                          </div>
                        </div>

                        {examples.length > 0 && (
                          <SectionCard title="Examples" icon={FileCode2}>
                            <div className="space-y-4">
                              {examples.map((example, index) => (
                                <div key={index} className="rounded-2xl border border-white/10 bg-[#07111f] p-4">
                                  <div className="mb-3 text-sm font-semibold text-cyan-300">
                                    Example {index + 1}
                                  </div>

                                  <div className="space-y-3 text-sm">
                                    <div>
                                      <div className="mb-1 text-xs uppercase tracking-[0.18em] text-slate-500">Input</div>
                                      <pre className="overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-slate-950 p-3 text-slate-200">
                                        {example.input}
                                      </pre>
                                    </div>

                                    <div>
                                      <div className="mb-1 text-xs uppercase tracking-[0.18em] text-slate-500">Output</div>
                                      <pre className="overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-slate-950 p-3 text-emerald-300">
                                        {example.output}
                                      </pre>
                                    </div>

                                    {example.explanation && (
                                      <div>
                                        <div className="mb-1 text-xs uppercase tracking-[0.18em] text-slate-500">Explanation</div>
                                        <p className="text-slate-300">{example.explanation}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </SectionCard>
                        )}

                        {constraints.length > 0 && (
                          <SectionCard title="Constraints" icon={AlertTriangle}>
                            <ul className="space-y-3">
                              {constraints.map((item, index) => (
                                <li key={index} className="flex gap-3 text-sm text-slate-300">
                                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-300" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </SectionCard>
                        )}
                      </div>
                    )}

                    {activeLeftTab === 'testcases' && (
                      <div className="space-y-4">
                        {testCases.length === 0 ? (
                          <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-6 text-sm text-slate-400">
                            No public test cases available.
                          </div>
                        ) : (
                          testCases.map((tc, index) => (
                            <div
                              key={tc.id || index}
                              className="rounded-3xl border border-white/10 bg-white/5 p-4"
                            >
                              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                <h3 className="font-medium text-white">{tc.testName}</h3>
                                <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                                  Expected Output
                                </span>
                              </div>
                              <div className="grid gap-4 xl:grid-cols-2">
                                <div className="rounded-2xl border border-white/10 bg-[#07111f] p-4">
                                  <div className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-500">Input</div>
                                  <pre className="overflow-auto whitespace-pre-wrap text-xs text-slate-200">
                                    {tc.input}
                                  </pre>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-[#07111f] p-4">
                                  <div className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-500">Output</div>
                                  <pre className="overflow-auto whitespace-pre-wrap text-xs text-emerald-300">
                                    {tc.output}
                                  </pre>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </aside>

              <DragHandle onMouseDown={startVerticalDrag} orientation="vertical" />
            </>
          )}

          <section className="min-w-0 flex-1 overflow-hidden rounded-[28px] border border-white/10 bg-[#081220]/90 backdrop-blur-xl">
            <div className="flex h-full min-h-0 flex-col">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-2">
                  <button className="h-3 w-3 rounded-full bg-rose-400/80" />
                  <button className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <button className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <div className="ml-3 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                    {language}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {accepted && quality && (
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      Quality {overallScore.toFixed(1)}/10
                    </div>
                  )}
                  {accepted ? (
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      Accepted
                    </div>
                  ) : result?.status ? (
                    <div className="rounded-full border border-rose-400/20 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-300">
                      {result.status}
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="flex min-h-0 flex-1 flex-col">
                <div
                  className="min-h-0"
                  style={{ height: isFullscreenEditor ? '100%' : `${100 - bottomHeight}%` }}
                >
                  <Editor
                    height="100%"
                    language={monacoLanguage}
                    theme="vs-dark"
                    value={code}
                    onChange={(value) => setCode(value || '')}
                    options={{
                      automaticLayout: true,
                      minimap: { enabled: false },
                      fontSize: 14,
                      scrollBeyondLastLine: false,
                      wordWrap: 'on',
                      tabSize: 4,
                      padding: { top: 18, bottom: 18 },
                      roundedSelection: true,
                      cursorBlinking: 'smooth',
                      smoothScrolling: true,
                      quickSuggestions: true,
                      contextmenu: true,
                      copyWithSyntaxHighlighting: true
                    }}
                  />
                </div>

                {!isFullscreenEditor && (
                  <>
                    <DragHandle onMouseDown={startHorizontalDrag} orientation="horizontal" />

                    <div
                      className="min-h-0 border-t border-white/10 bg-[#07111f]/80"
                      style={{ height: `${bottomHeight}%` }}
                    >
                      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => setActiveBottomTab('result')}
                            className={`rounded-2xl px-4 py-2 text-sm transition ${
                              activeBottomTab === 'result'
                                ? 'bg-cyan-400 text-slate-950'
                                : 'bg-white/5 text-slate-300 hover:bg-white/10'
                            }`}
                          >
                            <TerminalSquare className="mr-2 inline h-4 w-4" />
                            Result
                          </button>

                          <button
                            onClick={() => setActiveBottomTab('quality')}
                            disabled={!accepted || !quality}
                            className={`rounded-2xl px-4 py-2 text-sm transition ${
                              activeBottomTab === 'quality'
                                ? 'bg-emerald-400 text-slate-950'
                                : 'bg-white/5 text-slate-300 hover:bg-white/10'
                            } disabled:cursor-not-allowed disabled:opacity-40`}
                          >
                            <Sparkles className="mr-2 inline h-4 w-4" />
                            Code Quality
                          </button>
                        </div>

                        <div className="text-xs uppercase tracking-[0.18em] text-slate-500">
                          Result Console
                        </div>
                      </div>

                      <div className="h-[calc(100%-57px)] overflow-y-auto p-4">
                        {activeBottomTab === 'result' && (
                          <>
                            {!result ? (
                              <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-slate-400">
                                Run your code to view execution details.
                              </div>
                            ) : (
                              <div className="space-y-4">
                                <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                                    <div className="flex items-center gap-3">
                                      {result.status === 'Accepted' ? (
                                        <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                                      ) : (
                                        <XCircle className="h-6 w-6 text-rose-400" />
                                      )}
                                      <div>
                                        <div className="text-lg font-semibold text-white">{result.status}</div>
                                        <div className="text-sm text-slate-400">
                                          {result.status === 'Accepted'
                                            ? 'All checks passed successfully.'
                                            : 'Review the output and fix the solution.'}
                                        </div>
                                      </div>
                                    </div>

                                    {accepted && quality && (
                                      <div className="mt-5 rounded-2xl border border-emerald-400/15 bg-emerald-500/10 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                          <div className="flex items-center gap-2 text-emerald-300">
                                            <ShieldCheck className="h-5 w-5" />
                                            <span className="font-medium">Code quality available</span>
                                          </div>
                                          <button
                                            onClick={() => setActiveBottomTab('quality')}
                                            className="rounded-xl bg-white/10 px-3 py-2 text-xs text-white transition hover:bg-white/15"
                                          >
                                            View report
                                          </button>
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                                      <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Runtime</div>
                                      <div className="mt-3 font-mono text-2xl text-cyan-300">
                                        {result.runtime || 'N/A'}
                                      </div>
                                    </div>
                                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                                      <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Memory</div>
                                      <div className="mt-3 font-mono text-2xl text-cyan-300">
                                        {result.memory || 'N/A'}
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {result.codeOutput && (
                                  <div className="rounded-3xl border border-white/10 bg-[#020817] p-4">
                                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
                                      <TerminalSquare className="h-4 w-4" />
                                      Output
                                    </div>
                                    <pre className="overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-slate-950 p-4 text-xs text-slate-200">
                                      {result.codeOutput}
                                    </pre>
                                  </div>
                                )}
                              </div>
                            )}
                          </>
                        )}

                        {activeBottomTab === 'quality' && (
                          <>
                            {!accepted || !quality ? (
                              <div className="flex h-full items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-8 text-center text-slate-400">
                                Code quality appears only after an accepted submission.
                              </div>
                            ) : (
                              <div className="space-y-4">
                                <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
                                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                                    <div className="flex items-center gap-3">
                                      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3">
                                        <BarChart3 className="h-6 w-6 text-emerald-300" />
                                      </div>
                                      <div>
                                        <div className="text-sm uppercase tracking-[0.18em] text-slate-500">
                                          Overall Quality
                                        </div>
                                        <div className="mt-1 text-4xl font-semibold text-white">
                                          {quality.overallScore}/10
                                        </div>
                                      </div>
                                    </div>

                                    <div className="mt-5 rounded-2xl border border-white/10 bg-[#07111f] p-4 text-sm text-slate-300">
                                      This review is shown only for accepted code, so users see quality feedback after solving the problem successfully.
                                    </div>
                                  </div>

                                  <div className="grid gap-3 sm:grid-cols-2">
                                    <ScoreBar label="Readability" value={quality.readability} />
                                    <ScoreBar label="Naming" value={quality.naming} />
                                    <ScoreBar label="Convention" value={quality.convention} />
                                    <ScoreBar label="Indentation" value={quality.indentation} />
                                    <div className="sm:col-span-2">
                                      <ScoreBar label="Maintainability" value={quality.maintainability} />
                                    </div>
                                  </div>
                                </div>

                                <div className="grid gap-4 xl:grid-cols-3">
                                  <SectionCard title="Strengths" icon={ShieldCheck}>
                                    <ul className="space-y-3">
                                      {quality.strengths?.length ? (
                                        quality.strengths.map((item, i) => (
                                          <li key={i} className="flex gap-3 text-sm text-slate-300">
                                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                                            <span>{item}</span>
                                          </li>
                                        ))
                                      ) : (
                                        <li className="text-sm text-slate-400">No strengths returned.</li>
                                      )}
                                    </ul>
                                  </SectionCard>

                                  <SectionCard title="Issues" icon={AlertTriangle}>
                                    <ul className="space-y-3">
                                      {quality.issues?.length ? (
                                        quality.issues.map((item, i) => (
                                          <li key={i} className="flex gap-3 text-sm text-slate-300">
                                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                                            <span>{item}</span>
                                          </li>
                                        ))
                                      ) : (
                                        <li className="text-sm text-slate-400">No issues returned.</li>
                                      )}
                                    </ul>
                                  </SectionCard>

                                  <SectionCard title="Suggestions" icon={Wand2}>
                                    <ul className="space-y-3">
                                      {quality.suggestions?.length ? (
                                        quality.suggestions.map((item, i) => (
                                          <li key={i} className="flex gap-3 text-sm text-slate-300">
                                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                                            <span>{item}</span>
                                          </li>
                                        ))
                                      ) : (
                                        <li className="text-sm text-slate-400">No suggestions returned.</li>
                                      )}
                                    </ul>
                                  </SectionCard>
                                </div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}