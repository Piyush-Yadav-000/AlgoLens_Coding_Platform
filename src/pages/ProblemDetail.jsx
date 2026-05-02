import { useParams, Link } from 'react-router-dom'
import { useQueries } from '@tanstack/react-query'
import api from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import { ChevronLeft, Play, Code, Hash, Database } from 'lucide-react'

export default function ProblemDetail() {
  const { id } = useParams()

  const [problemQuery, testCasesQuery] = useQueries({
    queries: [
      {
        queryKey: ['problem', id],
        queryFn: () => api.get(`/problems/${id}`).then(res => res.data),
      },
      {
        queryKey: ['testCases', id],
        queryFn: () => api.get(`/problems/${id}/testcases`).then(res => res.data),
      }
    ]
  })

  const problem = problemQuery.data
  const testCasesData = testCasesQuery.data

  if (problemQuery.isLoading || testCasesQuery.isLoading) return <LoadingSpinner />
  if (problemQuery.error || testCasesQuery.error) {
    return (
      <div className="p-8 text-center">
        Error: {problemQuery.error?.message || testCasesQuery.error?.message}
      </div>
    )
  }

  // ✅ Process test cases (DATABASE FIRST)
  const testCases = processTestCases(testCasesData, problem)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-2xl p-6 border shadow-sm">
        <div className="flex items-center space-x-4 flex-1">
          <Link to="/problems" className="p-2 hover:bg-gray-100 rounded-xl">
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </Link>
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gray-100">
                <Hash className="h-3 w-3 mr-1" />
                Problem #{problem?.id}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                problem?.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                problem?.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
              }`}>
                {problem?.difficulty}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 line-clamp-2">{problem?.title}</h1>
          </div>
        </div>
        
        <Link 
          to={`/problems/${id}/submit`}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl font-semibold hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl whitespace-nowrap"
        >
          <Play className="h-5 w-5 inline mr-2" />
          Solve Problem
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Statement + Test Cases */}
        <div className="lg:col-span-2 space-y-6">
          {/* Problem Statement */}
          <div className="bg-white rounded-2xl p-8 border shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-3">
              <Code className="h-7 w-7 text-blue-600" />
              <span>Problem Statement</span>
            </h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                {problem?.description}
              </p>
            </div>
          </div>

          {/* Test Cases */}
          <div className="bg-white rounded-2xl p-8 border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center space-x-3">
                <Database className="h-7 w-7 text-green-600" />
                <span>Test Cases ({testCases.length})</span>
              </h2>
              {testCasesData && Array.isArray(testCasesData) && testCasesData.length > 0 ? (
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold flex items-center space-x-1">
                  <Database className="h-3 w-3" />
                  <span>Database</span>
                </span>
              ) : (
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                  Generated
                </span>
              )}
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {testCases.map((testCase, index) => (
                <div key={testCase.id || index} className="group bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="font-semibold text-lg text-gray-900">
                      {testCase.testName || `Test Case ${index + 1}`}
                    </h4>
                    <span className="text-sm text-emerald-700 font-semibold bg-emerald-100 px-3 py-1 rounded-full">
                      {testCase.output}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-2 block">Input</label>
                      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm font-mono border-2 border-gray-200 max-h-40 overflow-auto">
                        {testCase.input}
                      </pre>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-2 block">Expected Output</label>
                      <pre className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-lg text-sm font-mono max-h-40 overflow-auto">
                        {testCase.output}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border shadow-sm sticky top-8">
            <h3 className="font-bold text-lg mb-6">📊 Stats</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                <span className="text-gray-600">Acceptance</span>
                <span className="font-semibold text-green-600">
                  {problem?.acceptanceRate ? `${Math.round(problem.acceptanceRate)}%` : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                <span className="text-gray-600">Total Test Cases</span>
                <span className="font-semibold text-blue-600">{testCasesData?.length || 0}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                <span className="text-gray-600">Public Test Cases</span>
                <span className="font-semibold text-green-600">{testCases.length}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                <span className="text-gray-600">Difficulty</span>
                <span className={`font-semibold px-2 py-1 rounded-full text-xs ${
                  problem?.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                  problem?.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {problem?.difficulty}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ✅ PERFECT Test Case Processor
function processTestCases(testCasesData, problem) {
  if (!testCasesData || !Array.isArray(testCasesData) || testCasesData.length === 0) {
    console.log('📦 Using fallback for problem', problem?.id);
    return getSmartFallbackTestCases(problem?.id?.toString(), problem?.title);
  }

  console.log('✅ Database test cases loaded:', testCasesData.length);
  
  return testCasesData.map(tc => {
    const formattedInput = tc.input || '{}';
    
    // ✅ Frontend handles formatting
    try {
      if (formattedInput && formattedInput !== '{}') {
        const parsed = JSON.parse(formattedInput);
        return {
          id: tc.id,
          testName: tc.testName,
          input: JSON.stringify(parsed, null, 2),
          output: tc.expectedOutput,
        };
      }
    } catch (e) {
      // Raw string input
      return {
        id: tc.id,
        testName: tc.testName,
        input: formattedInput,
        output: tc.expectedOutput,
      };
    }
    
    return {
      id: tc.id,
      testName: tc.testName,
      input: formattedInput,
      output: tc.expectedOutput,
    };
  });
}


// ✅ Smart Fallbacks (backup if no database test cases)
function getSmartFallbackTestCases(id, title) {
  const testCasesMap = {
    '1': [
      { input: JSON.stringify({nums: [2,7,11,15], target: 9}, null, 2), output: '[0,1]', testName: 'Basic case' },
      { input: JSON.stringify({nums: [3,2,4], target: 6}, null, 2), output: '[1,2]', testName: 'Different positions' },
      { input: JSON.stringify({nums: [3,3], target: 6}, null, 2), output: '[0,1]', testName: 'Same values' }
    ],
    // ... add other fallbacks as needed
  };

  if (testCasesMap[id]) return testCasesMap[id];
  if (title?.toLowerCase().includes('palindrome')) return testCasesMap['2'] || testCasesMap['1'];
  if (title?.toLowerCase().includes('sum')) return testCasesMap['1'];

  return [
    { input: JSON.stringify({}), output: '[]', testName: 'Default case' },
    { input: JSON.stringify({test: 'data'}), output: '"result"', testName: 'Sample input' }
  ];
}
