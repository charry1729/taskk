import { Zap, GitBranch, Network, Cpu, Target, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <nav className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Zap className="w-6 h-6 text-orange-500" strokeWidth={2.5} />
              <span className="text-xl font-semibold text-neutral-900">PySparkify</span>
            </div>

            <div className="flex items-center space-x-8">
              <a href="#problems" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Problems</a>
              <a href="#pricing" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Pricing</a>
              <a href="#dashboard" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Dashboard</a>
            </div>

            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors">
                Sign In
              </button>
              <Button href="#problems">Start Practicing Free</Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px]"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
                Become a Top 1%<br />
                <span className="text-gradient">Data Engineer.</span>
              </h1>
              <p className="text-xl text-neutral-600 mb-8 leading-relaxed">
                Practice real PySpark interview problems. Optimize distributed systems thinking. Get hired.
              </p>
              <div className="flex items-center space-x-4">
                <Button size="lg" href="#problems">
                  Start Practicing Free
                </Button>
                <Button size="lg" variant="secondary" href="#problems">
                  View Problems
                </Button>
              </div>
              <div className="mt-8 flex items-center space-x-6 text-sm text-neutral-500">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>Free tier available</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-neutral-900 rounded-xl shadow-2xl overflow-hidden border border-neutral-800">
                <div className="bg-neutral-800 px-4 py-3 flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-sm text-neutral-400 ml-4">spark_optimizer.py</span>
                </div>
                <div className="p-6 font-mono text-sm">
                  <div className="text-purple-400">def</div>{' '}
                  <div className="text-blue-400 inline">optimize_join</div>
                  <div className="text-neutral-400 inline">(df1, df2, key):</div>
                  <div className="ml-4 mt-2 text-neutral-300">
                    <div className="text-neutral-500"># Broadcast smaller dataset</div>
                    <div className="mt-1">
                      <span className="text-purple-400">from</span>{' '}
                      <span className="text-neutral-300">pyspark.sql.functions</span>{' '}
                      <span className="text-purple-400">import</span>{' '}
                      <span className="text-neutral-300">broadcast</span>
                    </div>
                    <div className="mt-2">
                      <span className="text-purple-400">return</span>{' '}
                      <span className="text-blue-400">df1</span>
                      <span className="text-neutral-400">.join(</span>
                    </div>
                    <div className="ml-8">
                      <span className="text-blue-400">broadcast</span>
                      <span className="text-neutral-400">(df2),</span>
                    </div>
                    <div className="ml-8">
                      <span className="text-neutral-300">key</span>
                    </div>
                    <div className="ml-4">
                      <span className="text-neutral-400">)</span>
                    </div>
                  </div>
                </div>
                <div className="bg-neutral-800 px-4 py-3 border-t border-neutral-700">
                  <div className="flex items-center justify-between text-xs">
                    <div className="text-green-500">Runtime: 2.3s (85% faster)</div>
                    <div className="text-blue-400">Memory: 450MB saved</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-full opacity-10 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-400 rounded-full opacity-10 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Interview Problems', value: '1,200+' },
              { label: 'Pro Users Land Interviews', value: '85%' },
              { label: 'Engineers Practicing', value: '10,000+' },
              { label: 'Company-tagged Questions', value: '150+' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Why PySparkify</h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              The complete platform for mastering distributed systems interviews
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Network className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Real Distributed Systems Problems
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                Focus on joins, shuffles, skew, partitions. Master the concepts that matter in production environments.
              </p>
            </div>

            <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                AI Optimization Coach
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                Explains execution plans and Spark DAGs. Get instant feedback on query optimization strategies.
              </p>
            </div>

            <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                Hiring-Ready Assessments
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                Timed, real-world Spark simulations. Practice under interview conditions with company-specific problems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-8 mb-8 opacity-40 grayscale">
              <div className="text-2xl font-bold">Amazon</div>
              <div className="text-2xl font-bold">Uber</div>
              <div className="text-2xl font-bold">Databricks</div>
              <div className="text-2xl font-bold">Netflix</div>
              <div className="text-2xl font-bold">Airbnb</div>
            </div>
            <p className="text-sm text-neutral-500">Trusted by engineers at top companies</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "PySparkify helped me understand Spark optimization at a level I never reached before. Landed my dream role at a top tech company.",
                author: "Sarah Chen",
                role: "Data Engineer",
              },
              {
                quote: "The execution plan visualizations and AI explanations are game-changing. Finally understood why my joins were slow.",
                author: "Michael Rodriguez",
                role: "Senior Data Engineer",
              },
              {
                quote: "Best investment for interview prep. The real-world problems mirror what I faced in actual interviews.",
                author: "Priya Sharma",
                role: "Lead Data Engineer",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 border border-neutral-200">
                <p className="text-neutral-700 mb-4 leading-relaxed">{testimonial.quote}</p>
                <div>
                  <div className="font-semibold text-neutral-900">{testimonial.author}</div>
                  <div className="text-sm text-neutral-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Level Up Your Career?
          </h2>
          <p className="text-xl text-neutral-400 mb-8">
            Join 10,000+ engineers mastering data engineering interviews
          </p>
          <Button size="lg" href="#problems">
            Start Practicing Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      <footer className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-orange-500" strokeWidth={2.5} />
              <span className="text-neutral-400 text-sm">PySparkify</span>
            </div>
            <div className="text-sm text-neutral-500">
              2024 PySparkify. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
