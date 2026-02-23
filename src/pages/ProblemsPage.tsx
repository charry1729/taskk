import { useState } from 'react';
import { Search, Filter, CheckCircle2, Circle, Bookmark } from 'lucide-react';

const problems = [
  {
    id: 1,
    title: 'Optimize Skewed Join',
    difficulty: 'Hard',
    acceptance: '42%',
    status: 'solved',
    tags: ['Join', 'Skew', 'Optimization'],
    company: 'Amazon',
  },
  {
    id: 2,
    title: 'Partition Strategy for Large Dataset',
    difficulty: 'Medium',
    acceptance: '58%',
    status: 'attempted',
    tags: ['Partitioning', 'Performance'],
    company: 'Uber',
  },
  {
    id: 3,
    title: 'Broadcast Join Implementation',
    difficulty: 'Easy',
    acceptance: '71%',
    status: 'unsolved',
    tags: ['Join', 'Broadcast'],
    company: 'Netflix',
  },
  {
    id: 4,
    title: 'Window Function Performance',
    difficulty: 'Hard',
    acceptance: '38%',
    status: 'unsolved',
    tags: ['Window', 'Optimization'],
    company: 'Databricks',
  },
  {
    id: 5,
    title: 'Cache Strategy Selection',
    difficulty: 'Medium',
    acceptance: '64%',
    status: 'solved',
    tags: ['Caching', 'Memory'],
    company: 'Airbnb',
  },
  {
    id: 6,
    title: 'Shuffle Optimization Techniques',
    difficulty: 'Hard',
    acceptance: '45%',
    status: 'unsolved',
    tags: ['Shuffle', 'Optimization'],
    company: 'Amazon',
  },
  {
    id: 7,
    title: 'Data Skew Detection',
    difficulty: 'Medium',
    acceptance: '55%',
    status: 'attempted',
    tags: ['Skew', 'Debugging'],
    company: 'Uber',
  },
  {
    id: 8,
    title: 'RDD vs DataFrame Performance',
    difficulty: 'Easy',
    acceptance: '78%',
    status: 'solved',
    tags: ['RDD', 'DataFrame'],
    company: 'Netflix',
  },
];

export default function ProblemsPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProblems = problems.filter((problem) => {
    const matchesDifficulty = selectedDifficulty === 'all' || problem.difficulty === selectedDifficulty;
    const matchesStatus = selectedStatus === 'all' || problem.status === selectedStatus;
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDifficulty && matchesStatus && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-600 bg-green-50';
      case 'Medium':
        return 'text-orange-600 bg-orange-50';
      case 'Hard':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-neutral-600 bg-neutral-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'solved':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'attempted':
        return <Circle className="w-5 h-5 text-orange-400" />;
      default:
        return <Circle className="w-5 h-5 text-neutral-300" />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Practice Problems</h1>
          <p className="text-neutral-600">
            Master PySpark through real-world distributed systems challenges
          </p>
        </div>

        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="p-6 border-b border-neutral-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search problems..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center space-x-3">
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-4 py-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                >
                  <option value="all">All Difficulty</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="solved">Solved</option>
                  <option value="attempted">Attempted</option>
                  <option value="unsolved">Unsolved</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Acceptance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {filteredProblems.map((problem) => (
                  <tr
                    key={problem.id}
                    className="hover:bg-neutral-50 transition-colors cursor-pointer"
                    onClick={() => (window.location.hash = 'problem')}
                  >
                    <td className="px-6 py-4">{getStatusIcon(problem.status)}</td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-neutral-900">{problem.title}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          {problem.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-2 py-0.5 bg-neutral-100 text-neutral-600 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium ${getDifficultyColor(
                          problem.difficulty
                        )}`}
                      >
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-neutral-600">{problem.acceptance}</td>
                    <td className="px-6 py-4 text-sm text-neutral-600">{problem.company}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-neutral-400 hover:text-orange-500 transition-colors">
                        <Bookmark className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProblems.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-neutral-500">No problems found matching your filters.</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-neutral-600">
          <div>
            Showing {filteredProblems.length} of {problems.length} problems
          </div>
          <div className="flex items-center space-x-4">
            <span>Progress: {problems.filter((p) => p.status === 'solved').length}/{problems.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
