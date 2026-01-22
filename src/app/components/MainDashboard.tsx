import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/app/components/ui/collapsible';
import { Button } from '@/app/components/ui/button';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Mock data
const marketData = [
  { time: '9:30', value: 21500 },
  { time: '10:00', value: 21550 },
  { time: '10:30', value: 21480 },
  { time: '11:00', value: 21520 },
  { time: '11:30', value: 21600 },
  { time: '12:00', value: 21580 },
  { time: '12:30', value: 21650 },
  { time: '13:00', value: 21620 },
];

const globalIndices = [
  { name: 'Nifty 50', value: 21620, change: +0.45, changeValue: +96 },
  { name: 'Bank Nifty', value: 47230, change: +0.32, changeValue: +150 },
  { name: 'Nifty IT', value: 35420, change: -0.18, changeValue: -64 },
  { name: 'Nifty Pharma', value: 18950, change: +0.67, changeValue: +126 },
];

const timeframes = [
  { period: '5min', trend: 'up', strength: 'Strong', color: 'success' },
  { period: '15min', trend: 'up', strength: 'Moderate', color: 'success' },
  { period: '1hr', trend: 'neutral', strength: 'Weak', color: 'warning' },
  { period: 'Daily', trend: 'down', strength: 'Weak', color: 'muted' },
];

export function MainDashboard() {
  const [showExplanation, setShowExplanation] = useState(false);
  
  const safetyScore = 72;
  const marketRegime = 'Trend';
  const decision = 'CALL';
  const probability = 68;

  return (
    <div className="space-y-6">
      {/* Top Row - Market Regime & Safety Score */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Market Regime Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Market Regime
            </CardTitle>
            <CardDescription>Current market behavior pattern</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-3xl font-medium">{marketRegime}</div>
                <Badge variant="outline" className="text-lg py-1 px-3">
                  Active
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Market is showing strong directional movement with consistent higher highs. Trend-following strategies may work well.
              </p>
              <div className="pt-2">
                <ResponsiveContainer width="100%" height={120}>
                  <AreaChart data={marketData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                    <YAxis domain={['dataMin - 50', 'dataMax + 50']} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--chart-1))"
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Safety Score */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Safety Score
            </CardTitle>
            <CardDescription>Market safety indicator (0-100)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-medium text-primary">{safetyScore}</div>
                <p className="text-sm text-muted-foreground mt-2">
                  Moderately safe conditions
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Risk Level</span>
                  <span className="font-medium">Moderate</span>
                </div>
                <Progress value={safetyScore} className="h-3" />
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                <div className="text-center">
                  <div className="font-medium text-destructive">0-40</div>
                  <div>High Risk</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-warning">41-70</div>
                  <div>Moderate</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-success">71-100</div>
                  <div>Low Risk</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Decision Card */}
      <Card className="border-2 border-primary">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              AI Trading Decision
            </span>
            <Badge variant="secondary" className="text-base py-1 px-4">
              {probability}% Probability
            </Badge>
          </CardTitle>
          <CardDescription>
            Based on multi-timeframe analysis and market regime
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Decision Badges */}
            <div className="flex items-center justify-center gap-4">
              <Badge
                variant={decision === 'CALL' ? 'default' : 'outline'}
                className="text-2xl py-3 px-8 cursor-pointer hover:opacity-80"
              >
                CALL
              </Badge>
              <Badge
                variant={decision === 'PUT' ? 'default' : 'outline'}
                className="text-2xl py-3 px-8 cursor-pointer hover:opacity-80"
              >
                PUT
              </Badge>
              <Badge
                variant={decision === 'NO TRADE' ? 'default' : 'outline'}
                className="text-2xl py-3 px-8 cursor-pointer hover:opacity-80"
              >
                NO TRADE
              </Badge>
            </div>

            {/* Explanation */}
            <div className="bg-accent/30 rounded-lg p-4 space-y-2">
              <div className="flex items-start gap-2">
                <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Why CALL Option?</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Market is showing uptrend in 5min and 15min timeframes with increasing volume. Safety score above 70 indicates favorable conditions. However, 1hr timeframe shows neutral trend, so position sizing should be conservative.
                  </p>
                </div>
              </div>
            </div>

            {/* Why This Decision - Collapsible */}
            <Collapsible open={showExplanation} onOpenChange={setShowExplanation}>
              <CollapsibleTrigger asChild>
                <Button variant="outline" className="w-full">
                  <span>Learn: Why this decision?</span>
                  <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${showExplanation ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-4 space-y-3">
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <h4 className="font-medium">Technical Factors:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Price above 20 EMA on multiple timeframes</li>
                    <li>RSI showing strength without overbought conditions</li>
                    <li>Volume increasing on up moves</li>
                    <li>Support levels holding strong</li>
                  </ul>
                </div>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <h4 className="font-medium">Risk Management:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Conflicting 1hr timeframe suggests reduced position size</li>
                    <li>Stop loss recommended at recent swing low</li>
                    <li>Risk-reward ratio of 1:2 or better advised</li>
                    <li>Avoid overtrading - max 1 position today</li>
                  </ul>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </CardContent>
      </Card>

      {/* Multi-Timeframe & Global Indices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Multi-Timeframe Alignment */}
        <Card>
          <CardHeader>
            <CardTitle>Multi-Timeframe Analysis</CardTitle>
            <CardDescription>Trend alignment across timeframes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {timeframes.map((tf) => (
                <div
                  key={tf.period}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    {tf.trend === 'up' && <TrendingUp className="h-5 w-5 text-success" />}
                    {tf.trend === 'down' && <TrendingDown className="h-5 w-5 text-destructive" />}
                    {tf.trend === 'neutral' && <Minus className="h-5 w-5 text-warning" />}
                    <span className="font-medium">{tf.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{tf.strength}</span>
                    <Badge variant={tf.color as any}>
                      {tf.trend === 'up' ? 'Bullish' : tf.trend === 'down' ? 'Bearish' : 'Neutral'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-accent/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Interpretation:</strong> Higher timeframes (1hr, Daily) show weakness. Trade with caution and smaller position size.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Global Indices */}
        <Card>
          <CardHeader>
            <CardTitle>Market Snapshot</CardTitle>
            <CardDescription>Key index movements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {globalIndices.map((index) => (
                <div
                  key={index.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                >
                  <div>
                    <div className="font-medium">{index.name}</div>
                    <div className="text-2xl font-medium">{index.value.toLocaleString('en-IN')}</div>
                  </div>
                  <div className={`text-right ${index.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                    <div className="flex items-center gap-1 justify-end">
                      {index.change >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      <span className="font-medium">{index.change >= 0 ? '+' : ''}{index.change}%</span>
                    </div>
                    <div className="text-sm">
                      {index.changeValue >= 0 ? '+' : ''}{index.changeValue}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Important Reminder */}
      <Card className="border-warning">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-medium">Remember: NO-TRADE is a valid decision</p>
              <p className="text-sm text-muted-foreground">
                If market conditions don't align perfectly, or if you're uncertain, choosing not to trade is often the most disciplined decision. Your trading capital is preserved for better opportunities.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
