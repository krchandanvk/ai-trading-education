import { Link } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Shield, TrendingDown, GraduationCap, Target, Award, AlertCircle } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium">Nifty AI Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button>Start Free Trial</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-5xl font-medium tracking-tight">
            Stop Losing Money in Option Buying
          </h1>
          <p className="text-xl text-muted-foreground">
            Build discipline, make informed decisions, and learn when NO-TRADE is the best trade.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Link to="/signup">
              <Button size="lg" className="text-lg px-8">
                Start Free Trial
              </Button>
            </Link>
            <Link to="/learn">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-medium text-center mb-12">
          Discipline-First Trading Platform
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <Shield className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Safety Score</CardTitle>
              <CardDescription>
                Real-time market safety analysis from 0-100, helping you avoid high-risk trades
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <TrendingDown className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Multi-Timeframe Analysis</CardTitle>
              <CardDescription>
                See market conditions across 5min, 15min, 1hr, and daily charts before you trade
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <GraduationCap className="h-10 w-10 text-primary mb-2" />
              <CardTitle>AI Trading Coach</CardTitle>
              <CardDescription>
                Learn why each decision matters with educational insights, not just signals
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Target className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Paper Trading</CardTitle>
              <CardDescription>
                Practice with virtual money and get AI feedback on your trading discipline
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-medium">Our Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <div className="text-4xl font-medium text-primary">NO-TRADE</div>
                <p className="text-muted-foreground">
                  is a valid and often the best decision
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-medium text-primary">Discipline</div>
                <p className="text-muted-foreground">
                  matters more than frequency
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-medium text-primary">Education</div>
                <p className="text-muted-foreground">
                  over tips and guarantees
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification Preview */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-medium text-center mb-12">
          Build Discipline, Not Profits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Earn Badges</CardTitle>
              <CardDescription>
                Get rewarded for disciplined trading behavior, not wins
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Target className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Discipline Streak</CardTitle>
              <CardDescription>
                Track consecutive days of following your trading rules
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <GraduationCap className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Learning Progress</CardTitle>
              <CardDescription>
                Complete modules and earn certificates to level up
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto border-warning">
            <CardHeader>
              <div className="flex items-start gap-3">
                <AlertCircle className="h-6 w-6 text-warning flex-shrink-0 mt-1" />
                <div>
                  <CardTitle>Important Disclaimer</CardTitle>
                  <CardDescription className="mt-2 space-y-2">
                    <p>
                      This is an educational platform designed to help you learn trading discipline and market analysis. We do not provide trading tips, guarantees, or investment advice.
                    </p>
                    <p>
                      All trading involves risk. Past performance does not guarantee future results. Please consult with a SEBI-registered financial advisor before making investment decisions.
                    </p>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Nifty AI Dashboard. All rights reserved.</p>
          <p className="mt-2">SEBI-compliant educational platform. Not registered as an investment advisor.</p>
        </div>
      </footer>
    </div>
  );
}
