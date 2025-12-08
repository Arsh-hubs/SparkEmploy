import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [timeRange, setTimeRange] = useState('30days');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      // In a real app, you'd pass timeRange to the API
      const response = await adminAPI.getStats();
      const stats = response.data.stats;
      
      // Mock analytics data - in real app, this would come from backend
      const mockAnalytics = {
        overview: {
          totalStudents: stats.totalStudents,
          totalRecruiters: stats.totalRecruiters,
          totalJobs: stats.totalJobs,
          totalApplications: stats.totalApplications,
          placementRate: stats.placementRate,
          activeJobs: stats.activeJobs
        },
        growth: {
          studentGrowth: 15, // percentage
          recruiterGrowth: 8,
          jobGrowth: 12,
          applicationGrowth: 25
        },
        placements: {
          placedStudents: Math.round(stats.totalStudents * (stats.placementRate / 100)),
          byDepartment: [
            { department: 'Computer Science', placed: 45, total: 120 },
            { department: 'Electrical Engineering', placed: 32, total: 95 },
            { department: 'Mechanical Engineering', placed: 28, total: 80 },
            { department: 'Business Administration', placed: 38, total: 110 },
            { department: 'Civil Engineering', placed: 25, total: 70 }
          ]
        },
        activity: {
          dailyApplications: [45, 52, 38, 61, 55, 48, 52],
          monthlyTrend: [320, 450, 380, 520, 610, 580],
          topCompanies: [
            { name: 'TechCorp', jobs: 12, applications: 245 },
            { name: 'InnovateSoft', jobs: 8, applications: 189 },
            { name: 'DataSystems', jobs: 6, applications: 156 },
            { name: 'WebSolutions', jobs: 5, applications: 132 },
            { name: 'CloudTech', jobs: 4, applications: 98 }
          ]
        }
      };
      
      setAnalytics(mockAnalytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGrowthColor = (growth) => {
    if (growth > 20) return 'success';
    if (growth > 10) return 'primary';
    if (growth > 0) return 'warning';
    return 'danger';
  };

  const getGrowthIcon = (growth) => {
    if (growth > 0) return '📈';
    return '📉';
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-red-800">SparkEmploy</h2>
            <p className="text-sm text-gray-600">Admin Portal</p>
          </div>
          <nav className="mt-6">
            {[
              { name: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
              { name: 'User Management', path: '/admin/users', icon: '👥' },
              { name: 'Job Moderation', path: '/admin/jobs', icon: '💼' },
              { name: 'Analytics', path: '/admin/analytics', icon: '📈' },
              { name: 'System Settings', path: '/admin/settings', icon: '⚙️' },
            ].map((item) => (
              <a
                key={item.name}
                href={item.path}
                className="flex items-center px-6 py-3 text-gray-700 hover:bg-red-50 hover:text-red-700 transition duration-200"
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.name}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
              <p className="text-gray-600">Comprehensive insights and platform statistics</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="1year">Last Year</option>
              </select>
            </div>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Total Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-800">
                      {analytics.overview.totalStudents}
                    </p>
                    <div className="flex items-center mt-1">
                      <Badge variant={getGrowthColor(analytics.growth.studentGrowth)}>
                        {getGrowthIcon(analytics.growth.studentGrowth)} {analytics.growth.studentGrowth}%
                      </Badge>
                      <span className="text-sm text-gray-600 ml-2">vs last period</span>
                    </div>
                  </div>
                  <div className="text-4xl">🎓</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Total Recruiters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-800">
                      {analytics.overview.totalRecruiters}
                    </p>
                    <div className="flex items-center mt-1">
                      <Badge variant={getGrowthColor(analytics.growth.recruiterGrowth)}>
                        {getGrowthIcon(analytics.growth.recruiterGrowth)} {analytics.growth.recruiterGrowth}%
                      </Badge>
                      <span className="text-sm text-gray-600 ml-2">vs last period</span>
                    </div>
                  </div>
                  <div className="text-4xl">🏢</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Placement Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold text-gray-800">
                      {analytics.overview.placementRate}%
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {analytics.placements.placedStudents} students placed
                    </p>
                  </div>
                  <div className="text-4xl">✅</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Jobs & Applications */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Jobs & Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Total Jobs Posted</span>
                      <div className="flex items-center">
                        <span className="text-xl font-bold text-gray-800 mr-2">
                          {analytics.overview.totalJobs}
                        </span>
                        <Badge variant={getGrowthColor(analytics.growth.jobGrowth)}>
                          {analytics.growth.jobGrowth}%
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Active Jobs</span>
                      <span className="text-xl font-bold text-gray-800">
                        {analytics.overview.activeJobs}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">Total Applications</span>
                      <div className="flex items-center">
                        <span className="text-xl font-bold text-gray-800 mr-2">
                          {analytics.overview.totalApplications}
                        </span>
                        <Badge variant={getGrowthColor(analytics.growth.applicationGrowth)}>
                          {analytics.growth.applicationGrowth}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Companies */}
              <Card>
                <CardHeader>
                  <CardTitle>Top Companies by Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.activity.topCompanies.map((company, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-800">{company.name}</p>
                          <p className="text-sm text-gray-600">{company.jobs} jobs posted</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-800">{company.applications}</p>
                          <p className="text-sm text-gray-600">applications</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Placement by Department */}
            <Card>
              <CardHeader>
                <CardTitle>Placements by Department</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.placements.byDepartment.map((dept, index) => {
                    const placementRate = (dept.placed / dept.total) * 100;
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-800">{dept.department}</span>
                          <span className="text-gray-600">
                            {dept.placed}/{dept.total} ({placementRate.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${placementRate}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Summary Stats */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-blue-800 font-medium">Highest Placement</p>
                      <p className="text-blue-600">
                        {analytics.placements.byDepartment.reduce((max, dept) => 
                          (dept.placed / dept.total) > (max.placed / max.total) ? dept : max
                        ).department}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-800 font-medium">Total Placements</p>
                      <p className="text-blue-600 font-bold">
                        {analytics.placements.placedStudents} students
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activity Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Daily Applications */}
            <Card>
              <CardHeader>
                <CardTitle>Application Trends (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.activity.dailyApplications.map((count, index) => {
                    const maxApplications = Math.max(...analytics.activity.dailyApplications);
                    const percentage = (count / maxApplications) * 100;
                    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                    
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <span className="text-sm text-gray-600 w-8">{days[index]}</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-4">
                          <div 
                            className="bg-purple-600 h-4 rounded-full transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-800 w-8 text-right">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 text-center text-sm text-gray-600">
                  Total: {analytics.activity.dailyApplications.reduce((a, b) => a + b, 0)} applications this week
                </div>
              </CardContent>
            </Card>

            {/* Monthly Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Growth Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.activity.monthlyTrend.map((count, index) => {
                    const maxCount = Math.max(...analytics.activity.monthlyTrend);
                    const percentage = (count / maxCount) * 100;
                    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
                    
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <span className="text-sm text-gray-600 w-8">{months[index]}</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-4">
                          <div 
                            className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-800 w-12 text-right">
                          {count} apps
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 text-center text-sm text-gray-600">
                  Steady growth observed over past 6 months
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Insights */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Platform Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl mb-2">🚀</div>
                  <p className="font-medium text-green-800">High Demand</p>
                  <p className="text-sm text-green-600">Computer Science roles</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl mb-2">💼</div>
                  <p className="font-medium text-blue-800">Active Recruiters</p>
                  <p className="text-sm text-blue-600">12 new this month</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl mb-2">⭐</div>
                  <p className="font-medium text-purple-800">Top Performer</p>
                  <p className="text-sm text-purple-600">TechCorp - 245 apps</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl mb-2">📱</div>
                  <p className="font-medium text-orange-800">Mobile Usage</p>
                  <p className="text-sm text-orange-600">68% via mobile</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Analytics;