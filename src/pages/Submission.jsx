import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../services/api'
import Editor from '@monaco-editor/react'
import { ChevronLeft, Play, Copy, CheckCircle, XCircle, RefreshCw, Bug, Terminal } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Submission() {
  const { id } = useParams()
  const queryClient = useQueryClient()
  
  const [formData, setFormData] = useState({
    code: '// Loading starter code...',
    language: 'java'
  })
  const [editorHeight, setEditorHeight] = useState('500px')
  const [submissionResult, setSubmissionResult] = useState(null)

  // ✅ Load problem details + starter code
  const { data: problem, isLoading } = useQuery({
    queryKey: ['problemDetail', id],
    queryFn: () => api.get(`/problems/${id}`).then(res => res.data),
  })

  // ✅ Auto-load starter code
  useEffect(() => {
    if (problem?.starterCode) {
      setFormData({
        code: problem.starterCode,
        language: 'java'
      })
      setSubmissionResult(null)
    }
  }, [problem?.starterCode])

  // ✅ FIXED: Correct backend response structure
  const submitMutation = useMutation({
    mutationFn: (data) => api.post(`/submissions/submit/${id}`, data),
    onSuccess: (response) => {
      console.log('✅ Backend Response:', response.data)
      setSubmissionResult(response.data)
      toast.success(`${response.data.status === 'Accepted' ? '✅' : '⚠️'} ${response.data.status}`)
    },
    onError: (error) => {
      console.error('❌ Submission Error:', error)
      toast.error('❌ Submission failed')
    },
  })

  const copyCode = useCallback(() => {
    navigator.clipboard.writeText(formData.code)
    toast.success('📋 Code copied!')
  }, [formData.code])

  const handleEditorChange = (value) => {
    setFormData(prev => ({ ...prev, code: value || '' }))
  }

  // ✅ Monaco Editor Language Mapping
  const getMonacoLanguage = () => {
    const langMap = {
      'java': 'java',
      'python': 'python', 
      'javascript': 'javascript',
      'cpp': 'cpp'
    }
    return langMap[formData.language] || 'java'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading starter code...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-4 flex-1">
              <Link to={`/problems/${id}`} className="p-3 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all duration-200 shadow-sm">
                <ChevronLeft className="h-6 w-6 text-slate-600" />
              </Link>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-sm font-bold rounded-2xl shadow-lg">
                    Problem #{problem.id}
                  </span>
                  <span className={`px-4 py-2 rounded-2xl text-sm font-bold shadow-sm ${
                    problem.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800' :
                    problem.difficulty === 'Medium' ? 'bg-amber-100 text-amber-800' : 
                    'bg-rose-100 text-rose-800'
                  }`}>
                    {problem.difficulty}
                  </span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 via-gray-900 to-slate-800 bg-clip-text text-transparent leading-tight">
                  {problem.title}
                </h1>
                <p className="text-slate-600 mt-1 text-lg font-mono bg-slate-100 px-3 py-1 rounded-xl inline-block">
                  {problem.functionSignature}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 flex-shrink-0">
              <select
                value={formData.language}
                onChange={(e) => setFormData(prev => ({...prev, language: e.target.value}))}
                className="px-6 py-3 bg-white border-2 border-slate-200 rounded-2xl font-mono font-semibold text-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="cpp">C++</option>
              </select>
              
              <button
                onClick={copyCode}
                className="p-4 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center"
                title="Copy code"
              >
                <Copy className="h-5 w-5 text-slate-600" />
              </button>
              
              <button
                onClick={() => submitMutation.mutate(formData)}
                disabled={submitMutation.isPending}
                className="group px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-3xl font-black text-lg shadow-2xl hover:shadow-3xl active:scale-[0.98] transition-all duration-200 flex items-center gap-3 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitMutation.isPending ? (
                  <>
                    <RefreshCw className="h-5 w-5 animate-spin" />
                    <span>Running...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                    <span>Run & Submit</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Monaco Code Editor */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Code Editor
              </h2>
              <div className="flex items-center gap-4 text-sm text-slate-500 font-mono">
                <span>Auto-save enabled</span>
                <span>• {formData.language.toUpperCase()}</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-b from-slate-900/95 to-slate-900 rounded-3xl border-4 border-slate-800/50 shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-500">
              <Editor
                height={editorHeight}
                language={getMonacoLanguage()}
                theme="vs-dark"
                value={formData.code}
                onChange={handleEditorChange}
                options={{
                  fontSize: 15,
                  fontFamily: "'Fira Code', 'Cascadia Code', 'Monaco', monospace",
                  fontLigatures: true,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  wordWrap: 'on',
                  bracketPairColorization: { enabled: true },
                  cursorBlinking: 'smooth',
                  cursorSmoothCaretAnimation: 'on',
                  tabSize: 4,
                  insertSpaces: true,
                  renderIndentGuides: true,
                  renderLineHighlight: 'gutter',
                  roundedSelection: true,
                  smoothScrolling: true,
                  codeLens: false,
                }}
              />
            </div>
          </div>

          {/* 🔥 PERFECT Results Panel with Code Output */}
          <div className="space-y-8 lg:sticky lg:top-8 lg:max-h-screen lg:overflow-y-auto">
            {/* Execution Result */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 border border-white/50 shadow-2xl">
              <h3 className="text-3xl font-black mb-10 flex items-center gap-4 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 bg-clip-text text-transparent">
                <Play className="h-10 w-10" />
                Execution Result
              </h3>
              
              {submitMutation.isPending && (
                <div className="flex items-center gap-6 p-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-3xl border-4 border-cyan-200 shadow-2xl">
                  <div className="animate-spin rounded-3xl h-20 w-20 bg-gradient-to-r from-cyan-500 to-blue-600 p-5 shadow-2xl">
                    <RefreshCw className="h-10 w-10 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-black text-cyan-900 mb-3">Running Tests</div>
                    <div className="text-xl text-cyan-800 font-semibold">
                      Evaluating {problem?.publicTestCases || 0} test cases...
                    </div>
                  </div>
                </div>
              )}
              
              {submissionResult && (
                <div className={`p-10 rounded-4xl border-8 shadow-3xl transition-all duration-700 ${
                  submissionResult.status === 'Accepted'
                    ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-400 shadow-emerald-500/25'
                    : submissionResult.status === 'Wrong Answer'
                    ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-400 shadow-amber-500/25'
                    : 'bg-gradient-to-br from-rose-50 to-red-50 border-rose-400 shadow-red-500/25'
                }`}>
                  <div className="flex items-start gap-8 mb-8">
                    {submissionResult.status === 'Accepted' ? (
                      <CheckCircle className="h-24 w-24 flex-shrink-0 text-emerald-600 mt-2 shadow-2xl" />
                    ) : submissionResult.status === 'Wrong Answer' ? (
                      <XCircle className="h-24 w-24 flex-shrink-0 text-amber-600 mt-2 shadow-2xl" />
                    ) : (
                      <XCircle className="h-24 w-24 flex-shrink-0 text-rose-600 mt-2 shadow-2xl" />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-5xl font-black mb-6 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                        {submissionResult.status}
                      </h4>
                      <div className="grid lg:grid-cols-2 gap-8 bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                        <div className="space-y-3">
                          <span className="text-slate-600 font-semibold uppercase tracking-wide text-xs">Runtime</span>
                          <div className="font-mono text-4xl font-black text-emerald-700 drop-shadow-lg">
                            {submissionResult.runtime}
                          </div>
                        </div>
                        <div className="space-y-3">
                          <span className="text-slate-600 font-semibold uppercase tracking-wide text-xs">Memory</span>
                          <div className="font-mono text-4xl font-black text-blue-700 drop-shadow-lg">
                            {submissionResult.memory}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 🔥 INDIVIDUAL TEST CASES */}
                  {submissionResult.testcases && submissionResult.testcases.length > 0 && (
                    <div className="mb-8">
                      <h5 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-3">
                        <Terminal className="h-8 w-8" />
                        Test Cases ({submissionResult.testcases.length})
                      </h5>
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {submissionResult.testcases.map((tc, index) => (
                          <div key={index} className={`p-6 rounded-2xl border-4 shadow-lg ${
                            tc.status === '✅ Accepted' 
                              ? 'bg-emerald-50 border-emerald-300' 
                              : 'bg-rose-50 border-rose-300'
                          }`}>
                            <div className="flex items-center justify-between mb-4">
                              <span className="font-mono text-xl font-bold text-slate-800">
                                Test Case {tc.testcase}
                              </span>
                              <span className={`px-4 py-2 rounded-xl font-bold text-sm ${
                                tc.status === '✅ Accepted' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                              }`}>
                                {tc.status}
                              </span>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4 text-sm bg-white/50 rounded-xl p-4 font-mono">
                              <div><strong>Expected:</strong> <code>{tc.expected}</code></div>
                              <div><strong>Your Output:</strong> <code>{tc.output}</code></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 🔥 COMPILATION ERRORS & CODE OUTPUT */}
                  {(submissionResult.codeOutput || submissionResult.testcases?.length === 0) && (
                    <div className="space-y-6">
                      <h5 className="text-2xl font-bold text-slate-800 flex items-center gap-3 border-b border-slate-200 pb-4">
                        <Bug className="h-8 w-8 text-orange-600" />
                        Code Output / Errors
                      </h5>
                      
                      {/* 🔥 COMPILATION ERRORS */}
                      {submissionResult.codeOutput && submissionResult.codeOutput.includes('error') && (
                        <div className="p-6 bg-gradient-to-r from-rose-50 to-red-50 border-2 border-rose-200 rounded-2xl shadow-lg">
                          <pre className="text-sm font-mono text-rose-800 bg-rose-100/50 p-4 rounded-xl border border-rose-200 overflow-auto max-h-60">
                            {submissionResult.codeOutput}
                          </pre>
                        </div>
                      )}
                      
                      {/* 🔥 SUCCESSFUL OUTPUT */}
                      {submissionResult.codeOutput && !submissionResult.codeOutput.includes('error') && (
                        <div className="p-6 bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-2xl shadow-lg">
                          <pre className="text-sm font-mono text-emerald-800 bg-emerald-100/50 p-4 rounded-xl border border-emerald-200 overflow-auto max-h-60 whitespace-pre-wrap">
                            {submissionResult.codeOutput}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
              
              {/* Default state */}
              {!submissionResult && !submitMutation.isPending && (
                <div className="p-16 bg-gradient-to-br from-slate-50 to-white rounded-4xl border-4 border-dashed border-slate-300 shadow-xl text-center group hover:shadow-2xl transition-all duration-300">
                  <Play className="h-24 w-24 mx-auto mb-8 text-slate-400 group-hover:text-slate-500 transition-colors duration-200 shadow-2xl" />
                  <div className="text-3xl font-black text-slate-600 mb-4 group-hover:text-slate-700">Ready to Execute</div>
                  <p className="text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
                    Click "Run & Submit" to test your solution against <span className="font-bold text-emerald-600">{problem?.publicTestCases || 0}</span> test cases
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
