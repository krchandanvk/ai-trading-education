import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import {
  Trophy,
  Award,
  Target,
  Flame,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

const badges = [
  { id: 1, name: 'First NO-TRADE', description: 'Chose not to trade when conditions were unclear', icon: CheckCircle2, earned: true },
  { id: 2, name: '7-Day Streak', description: 'Followed your trading rules for 7 consecutive days', icon: Flame, earned: true },
  { id: 3, name: 'Discipline Master', description: 'Completed all beginner lessons', icon: Award, earned: true },
  { id: 4, name: 'Risk Manager', description: 'Never exceeded 2% risk per trade for 30 days', icon: Target, earned: false },
  { id: 5, name: '30-Day Streak', description: 'Maintained discipline for 30 days', icon: Flame, earned: false },
  { id: 6, name: 'Paper Trading Pro', description: 'Completed 50 paper trades', icon: Trophy, earned: false },
];

const weeklyChallenge = {
  title: 'This Week: Practice Patience',
  description: 'Take at least 3 NO-TRADE decisions when market conditions are unclear',
  progress: 2,
  goal: 3,
};

export function ProgressPage() {
  const xpCurrent = 1250;
  const xpNext = 2000;
  const level = 5;
  const disciplineStreak = 12;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Your Progress</h1>
        <p className="text-muted-foreground">
          Track your journey toward becoming a disciplined trader
        </p>
      </div>

      {/* Level & XP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Level Progress
            </CardTitle>
            <CardDescription>
              Level {level} • {xpCurrent} / {xpNext} XP
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-6">
              <div className="text-6xl font-medium text-primary mb-2">{level}</div>
              <p className="text-sm text-muted-foreground">Current Level</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">XP Progress</span>
                <span className="font-medium">{Math.round((xpCurrent / xpNext) * 100)}%</span>
              </div>
              <Progress value={(xpCurrent / xpNext) * 100} className="h-2" />
            </div>
            <div className="text-sm text-muted-foreground text-center">
              {xpNext - xpCurrent} XP until Level {level + 1}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-primary" />
              Discipline Streak
            </CardTitle>
            <CardDescription>
              Consecutive days of disciplined trading
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-6">
              <div className="text-6xl font-medium text-primary mb-2">{disciplineStreak}</div>
              <p className="text-sm text-muted-foreground">Days</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground text-center">
                Keep going! Your longest streak was 18 days.
              </p>
              <div className="flex justify-center gap-1">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-8 w-8 rounded ${
                      i < disciplineStreak % 7
                        ? 'bg-primary'
                        : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Challenge */}
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Weekly Challenge
          </CardTitle>
          <CardDescription>{weeklyChallenge.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{weeklyChallenge.title}</span>
              <span className="text-muted-foreground">
                {weeklyChallenge.progress} / {weeklyChallenge.goal}
              </span>
            </div>
            <Progress
              value={(weeklyChallenge.progress / weeklyChallenge.goal) * 100}
              className="h-3"
            />
          </div>
          <div className="bg-accent/20 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Reward:</strong> +500 XP and "Patient Trader" badge
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <div>
        <h2 className="text-xl font-medium mb-4">Badges Earned</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <Card key={badge.id} className={!badge.earned ? 'opacity-50' : ''}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center ${
                      badge.earned ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <badge.icon
                      className={`h-6 w-6 ${
                        badge.earned ? 'text-primary-foreground' : 'text-muted-foreground'
                      }`}
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="font-medium">{badge.name}</h3>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    {badge.earned && (
                      <Badge variant="secondary" className="mt-2">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Earned
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Discipline Stats
          </CardTitle>
          <CardDescription>Your trading behavior over the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Total Trades</div>
              <div className="text-3xl font-medium">24</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">NO-TRADE Decisions</div>
              <div className="text-3xl font-medium text-primary">18</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Rules Followed</div>
              <div className="text-3xl font-medium text-success">92%</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Lessons Completed</div>
              <div className="text-3xl font-medium">7</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
