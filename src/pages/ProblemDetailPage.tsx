import { useState } from 'react';
import {
  Play,
  Send,
  Sparkles,
  Lock,
  CheckCircle2,
  XCircle,
  Clock,
  MemoryStick,
  ChevronLeft,
  GitBranch,
} from 'lucide-react';

export default function ProblemDetailPage() {
  const [activeTab, setActiveTab] = useState('description');
  const [code, setCode] = useState(`from pyspark.sql import SparkSession
from pyspark.sql.functions import *

def optimize_join(df1, df2, key):
    # Your solution here
    pass`);
  const [showAI, setShowAI] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);

  const runCode = () => {
    setTestResults({
      passed: 2,
      total: 3,
      runtime: '2.3s',
      memory: '450MB',
      tests: [
        { name: 'Test Case 1: Small dataset', passed: true },
        { name: 'Test Case 2: Large dataset with skew', passed: true },
        { name: 'Test Case 3: Multiple join keys', passed: false },
      ],
    });
  };

  return (
    <div className="flex h-screen bg-neutral-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-neutral-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <a
                href="#problems"
                className="text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </a>
              <div>
                <h1 className="text-xl font-semibold text-neutral-900">
                  Optimize Skewed Join
                </h1>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs px-2 py-0.5 bg-red-50 text-red-600 rounded font-medium">
                    Hard
                  </span>
                  <span className="text-xs text-neutral-500">Acceptance: 42%</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowAI(!showAI)}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI Assistant</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-1/2 border-r border-neutral-200 bg-white overflow-y-auto">
            <div className="border-b border-neutral-200">
              <div className="flex space-x-1 px-6 pt-4">
                {['description', 'examples', 'hints', 'solution'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                      activeTab === tab
                        ? 'bg-neutral-50 text-neutral-900 border-b-2 border-orange-500'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'description' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                      Problem Statement
                    </h3>
                    <p className="text-neutral-700 leading-relaxed">
                      You are given two DataFrames with significant data skew in the join key.
                      Optimize the join operation to minimize shuffle and improve performance.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                      Requirements
                    </h3>
                    <ul className="space-y-2 text-neutral-700">
                      <li className="flex items-start space-x-2">
                        <span className="text-orange-500 mt-1">•</span>
                        <span>Handle skewed join keys efficiently</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-orange-500 mt-1">•</span>
                        <span>Minimize data shuffle across the cluster</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="text-orange-500 mt-1">•</span>
                        <span>Optimize memory usage during join operation</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                      Constraints
                    </h3>
                    <ul className="space-y-2 text-neutral-700 font-mono text-sm">
                      <li>• Dataset size: 1TB - 10TB</li>
                      <li>• Join key cardinality: High skew (80/20 distribution)</li>
                      <li>• Available memory per executor: 16GB</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'examples' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-3">
                      Example 1: Basic Skewed Join
                    </h3>
                    <div className="bg-neutral-900 rounded-lg p-4 font-mono text-sm">
                      <div className="text-neutral-400"># Input DataFrames</div>
                      <div className="text-neutral-200 mt-2">
                        df1: 1M rows, key distribution: 80% in top 10 keys
                      </div>
                      <div className="text-neutral-200">
                        df2: 500K rows, uniformly distributed
                      </div>
                      <div className="text-neutral-400 mt-4"># Expected Output</div>
                      <div className="text-neutral-200 mt-2">
                        Optimized join with balanced partitions
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'hints' && (
                <div className="space-y-4">
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="font-medium text-orange-900 mb-2">Hint 1</div>
                    <p className="text-orange-800 text-sm">
                      Consider using broadcast joins for smaller DataFrames to avoid shuffle.
                    </p>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="font-medium text-orange-900 mb-2">Hint 2</div>
                    <p className="text-orange-800 text-sm">
                      Salting technique can help distribute skewed keys across multiple partitions.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'solution' && (
                <div className="flex flex-col items-center justify-center py-16">
                  <Lock className="w-12 h-12 text-neutral-400 mb-4" />
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    Solution Locked
                  </h3>
                  <p className="text-neutral-600 text-center mb-6">
                    Upgrade to Pro to access detailed solutions and explanations
                  </p>
                  <button className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                    Upgrade to Pro
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="w-1/2 flex flex-col bg-neutral-900">
            <div className="bg-neutral-800 px-6 py-3 flex items-center justify-between border-b border-neutral-700">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-neutral-400">Python</span>
                <button className="text-sm text-neutral-400 hover:text-white transition-colors flex items-center space-x-1">
                  <GitBranch className="w-4 h-4" />
                  <span>View Execution Plan</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={runCode}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
                >
                  <Play className="w-4 h-4" />
                  <span>Run</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors text-sm font-medium">
                  <Send className="w-4 h-4" />
                  <span>Submit</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full p-6 bg-neutral-900 text-neutral-200 font-mono text-sm resize-none focus:outline-none"
                spellCheck={false}
              />
            </div>

            {testResults && (
              <div className="bg-neutral-800 border-t border-neutral-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Test Results</h3>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-green-400" />
                      <span className="text-neutral-400">{testResults.runtime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MemoryStick className="w-4 h-4 text-blue-400" />
                      <span className="text-neutral-400">{testResults.memory}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {testResults.tests.map((test: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 p-3 bg-neutral-900 rounded-lg"
                    >
                      {test.passed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                      <span
                        className={`text-sm ${
                          test.passed ? 'text-neutral-300' : 'text-red-400'
                        }`}
                      >
                        {test.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-neutral-700">
                  <div className="text-sm text-neutral-400">
                    Passed {testResults.passed} of {testResults.total} test cases
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAI && (
        <div className="w-96 bg-white border-l border-neutral-200 flex flex-col">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-white" />
                <h3 className="text-white font-semibold">AI Spark Assistant</h3>
              </div>
              <button
                onClick={() => setShowAI(false)}
                className="text-white hover:text-neutral-200 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
              <div className="text-sm font-medium text-neutral-900 mb-2">
                AI Assistant
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed">
                I can help you understand Spark execution plans, optimize joins, and explain
                performance bottlenecks. What would you like to know?
              </p>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div className="text-sm font-medium text-orange-900 mb-2">User</div>
              <p className="text-sm text-orange-800">Explain this shuffle</p>
            </div>

            <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200">
              <div className="text-sm font-medium text-neutral-900 mb-2">
                AI Assistant
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed">
                The shuffle occurs because Spark needs to redistribute data across partitions to
                perform the join. With skewed data, most records go to a few partitions, causing
                performance issues. Consider using salting or broadcast joins to optimize.
              </p>
            </div>
          </div>

          <div className="p-4 border-t border-neutral-200">
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Ask about optimization..."
                className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
              <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 text-center">
              <button className="text-xs text-orange-600 hover:text-orange-700 font-medium">
                Upgrade to Pro for unlimited AI queries
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
