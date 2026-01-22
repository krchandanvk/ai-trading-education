import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp, BookOpen, Target } from 'lucide-react';

const userGrowthData = [
  { month: 'Jul', users: 120 },
  { month: 'Aug', users: 180 },
  { month: 'Sep', users: 250 },
  { month: 'Oct', users: 340 },
  { month: 'Nov', users: 480 },
  { month: 'Dec', users: 620 },
  { month: 'Jan', users: 850 },
];

const disciplineScoresData = [
  { range: '0-20', count: 15 },
  { range: '21-40', count: 45 },
  { range: '41-60', count: 180 },
  { range: '61-80', count: 340 },
  { range: '81-100', count: 270 },
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Platform analytics and user insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium">850</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-success">+37%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Discipline Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium">68.5</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-success">+5.2</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Learning Completion</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium">42%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Avg lessons completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">NO-TRADE Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium">45%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Platform average
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Active users over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={userGrowthData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke="hsl(var(--chart-1))"
                  fillOpacity={1}
                  fill="url(#colorUsers)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Discipline Score Distribution</CardTitle>
            <CardDescription>User performance breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={disciplineScoresData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>NO-TRADE Violations</CardTitle>
            <CardDescription>Users ignoring NO-TRADE signals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-medium text-destructive">12%</div>
            <p className="text-sm text-muted-foreground mt-2">
              Down from 18% last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avg Paper Trades</CardTitle>
            <CardDescription>Per active user</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-medium">24</div>
            <p className="text-sm text-muted-foreground mt-2">
              Trades per month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Conversion Rate</CardTitle>
            <CardDescription>Free to paid users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-medium text-success">8.5%</div>
            <p className="text-sm text-muted-foreground mt-2">
              Above industry average
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Health</CardTitle>
          <CardDescription>Key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">Daily Active Users</p>
                <p className="text-sm text-muted-foreground">24-hour engagement</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-medium">342</p>
                <p className="text-sm text-success">+12%</p>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">Avg Session Duration</p>
                <p className="text-sm text-muted-foreground">Time spent per session</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-medium">18m</p>
                <p className="text-sm text-success">+3m</p>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b">
              <div>
                <p className="font-medium">Lessons Completed Today</p>
                <p className="text-sm text-muted-foreground">Platform-wide</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-medium">156</p>
                <p className="text-sm text-success">+24</p>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium">Badges Earned Today</p>
                <p className="text-sm text-muted-foreground">User achievements</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-medium">89</p>
                <p className="text-sm text-success">+15</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
