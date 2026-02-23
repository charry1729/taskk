import {
  TrendingUp,
  Target,
  Award,
  Flame,
  Calendar,
  BarChart3,
  CheckCircle2,
  Clock,
  BookOpen,
} from 'lucide-react';

export default function DashboardPage() {
  const activityData = [
    [0, 1, 0, 2, 1, 3, 2],
    [1, 2, 1, 0, 3, 1, 2],
    [2, 0, 1, 1, 2, 0, 1],
    [0, 3, 2, 1, 0, 2, 1],
    [1, 1, 0, 2, 1, 3, 0],
    [2, 0, 1, 0, 2, 1, 2],
    [0, 1, 3, 2, 0, 1, 1],
  ];

  const recentProblems = [
    { title: 'Optimize Skewed Join', difficulty: 'Hard', status: 'Solved', time: '2h ago' },
    { title: 'Cache Strategy Selection', difficulty: 'Medium', status: 'Solved', time: '1d ago' },
    { title: 'Data Skew Detection', difficulty: 'Medium', status: 'Attempted', time: '2d ago' },
    { title: 'RDD vs DataFrame', difficulty: 'Easy', status: 'Solved', time: '3d ago' },
  ];

  const skillsData = [
    { name: 'Join Optimization', level: 85, color: 'bg-orange-500' },
    { name: 'Partitioning', level: 72, color: 'bg-blue-500' },
    { name: 'Caching', level: 90, color: 'bg-green-500' },
    { name: 'Shuffle Optimization', level: 65, color: 'bg-purple-500' },
    { name: 'Performance Tuning', level: 78, color: 'bg-red-500' },
  ];

  const getActivityColor = (count: number) => {
    if (count === 0) return 'bg-neutral-100';
    if (count === 1) return 'bg-green-200';
    if (count === 2) return 'bg-green-400';
    return 'bg-green-600';
  };

  return (
    <div className="min-h-screen bg-neutral-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Dashboard</h1>
          <p className="text-neutral-600">Track your progress and skill development</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-orange-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-1">147</div>
            <div className="text-sm text-neutral-600">Problems Solved</div>
            <div className="mt-2 text-xs text-green-600">+12 this week</div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-1">23</div>
            <div className="text-sm text-neutral-600">Day Streak</div>
            <div className="mt-2 text-xs text-orange-600">Keep it going!</div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-1">78%</div>
            <div className="text-sm text-neutral-600">Interview Readiness</div>
            <div className="mt-2 text-xs text-blue-600">Strong performance</div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-neutral-900 mb-1">12</div>
            <div className="text-sm text-neutral-600">Badges Earned</div>
            <div className="mt-2 text-xs text-green-600">Top 10% performer</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Activity Heatmap</h2>
                <Calendar className="w-5 h-5 text-neutral-400" />
              </div>

              <div className="space-y-2">
                <div className="flex space-x-2">
                  {activityData.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col space-y-2">
                      {week.map((day, dayIdx) => (
                        <div
                          key={dayIdx}
                          className={`w-4 h-4 rounded-sm ${getActivityColor(day)}`}
                          title={`${day} problems solved`}
                        ></div>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4 text-xs text-neutral-500">
                  <span>Less</span>
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 rounded-sm bg-neutral-100"></div>
                    <div className="w-3 h-3 rounded-sm bg-green-200"></div>
                    <div className="w-3 h-3 rounded-sm bg-green-400"></div>
                    <div className="w-3 h-3 rounded-sm bg-green-600"></div>
                  </div>
                  <span>More</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Skill Breakdown</h2>
                <BarChart3 className="w-5 h-5 text-neutral-400" />
              </div>

              <div className="space-y-4">
                {skillsData.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-neutral-700">{skill.name}</span>
                      <span className="text-sm text-neutral-600">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${skill.color} transition-all duration-500`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Recent Activity</h2>
                <Clock className="w-5 h-5 text-neutral-400" />
              </div>

              <div className="space-y-4">
                {recentProblems.map((problem, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg border border-neutral-200"
                  >
                    <div className="flex items-center space-x-4">
                      {problem.status === 'Solved' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Clock className="w-5 h-5 text-orange-400" />
                      )}
                      <div>
                        <div className="font-medium text-neutral-900">{problem.title}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-neutral-500">{problem.difficulty}</span>
                          <span className="text-xs text-neutral-400">•</span>
                          <span className="text-xs text-neutral-500">{problem.status}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-neutral-500">{problem.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-neutral-900">Interview Readiness</h2>
              </div>

              <div className="relative">
                <svg viewBox="0 0 100 100" className="w-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="8"
                    strokeDasharray={`${78 * 2.51} ${100 * 2.51}`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dy="7"
                    className="text-3xl font-bold"
                    fill="#171717"
                  >
                    78%
                  </text>
                </svg>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Strong Areas</span>
                  <span className="font-medium text-green-600">5</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Needs Practice</span>
                  <span className="font-medium text-orange-600">3</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Weak Areas</span>
                  <span className="font-medium text-red-600">1</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
              <BookOpen className="w-8 h-8 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Recommended Next</h3>
              <p className="text-orange-100 text-sm mb-4">
                Based on your progress, focus on shuffle optimization to reach 85% readiness.
              </p>
              <button className="w-full px-4 py-2 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-colors font-medium text-sm">
                View Problems
              </button>
            </div>

            <div className="bg-white rounded-xl border border-neutral-200 p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-4">Weekly Goal</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-600">Problems Solved</span>
                    <span className="text-sm font-medium text-neutral-900">12 / 15</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-500 transition-all duration-500"
                      style={{ width: '80%' }}
                    ></div>
                  </div>
                </div>
                <p className="text-xs text-neutral-500">3 more problems to reach your weekly goal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
