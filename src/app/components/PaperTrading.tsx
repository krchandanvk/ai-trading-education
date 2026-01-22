import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { Badge } from '@/app/components/ui/badge';
import { Alert, AlertDescription } from '@/app/components/ui/alert';
import {
  TrendingUp,
  TrendingDown,
  Info,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

const tradeHistory = [
  {
    id: 1,
    date: '2026-01-18',
    type: 'CALL',
    strike: 21600,
    entry: 150,
    exit: 180,
    pnl: +30,
    rulesFollowed: true,
    aiFeedback: 'Good entry timing. Followed stop loss discipline.',
  },
  {
    id: 2,
    date: '2026-01-17',
    type: 'PUT',
    strike: 21500,
    entry: 120,
    exit: 90,
    pnl: -30,
    rulesFollowed: true,
    aiFeedback: 'Valid setup but market reversed. Stop loss saved you from bigger loss.',
  },
  {
    id: 3,
    date: '2026-01-16',
    type: 'NO TRADE',
    strike: null,
    entry: null,
    exit: null,
    pnl: 0,
    rulesFollowed: true,
    aiFeedback: 'Excellent decision! Market was choppy and unclear.',
  },
  {
    id: 4,
    date: '2026-01-15',
    type: 'CALL',
    strike: 21550,
    entry: 140,
    exit: 105,
    pnl: -35,
    rulesFollowed: false,
    aiFeedback: 'Entry was against trend. Should have waited for confirmation.',
  },
];

export function PaperTrading() {
  const [tradeType, setTradeType] = useState('');
  const [strike, setStrike] = useState('');
  const [quantity, setQuantity] = useState('');
  const [entry, setEntry] = useState('');

  const handleSubmitTrade = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle trade submission
    alert('Paper trade submitted! Check your trade history below.');
  };

  const paperBalance = 100000;
  const usedCapital = 12000;
  const availableCapital = paperBalance - usedCapital;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Paper Trading</h1>
        <p className="text-muted-foreground">
          Practice trading with virtual money and get AI feedback on your decisions
        </p>
      </div>

      {/* Paper Balance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Paper Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium">₹{paperBalance.toLocaleString('en-IN')}</div>
            <p className="text-sm text-muted-foreground mt-1">Virtual trading capital</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Used Capital</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium">₹{usedCapital.toLocaleString('en-IN')}</div>
            <p className="text-sm text-muted-foreground mt-1">In open positions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-medium text-success">₹{availableCapital.toLocaleString('en-IN')}</div>
            <p className="text-sm text-muted-foreground mt-1">Ready to trade</p>
          </CardContent>
        </Card>
      </div>

      {/* Trade Entry Form */}
      <Card>
        <CardHeader>
          <CardTitle>Enter Paper Trade</CardTitle>
          <CardDescription>
            Practice your trading decisions with virtual money
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitTrade} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tradeType">Trade Type</Label>
                <Select value={tradeType} onValueChange={setTradeType}>
                  <SelectTrigger id="tradeType">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="call">CALL Option</SelectItem>
                    <SelectItem value="put">PUT Option</SelectItem>
                    <SelectItem value="notrade">NO TRADE</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {tradeType !== 'notrade' && tradeType && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="strike">Strike Price</Label>
                    <Input
                      id="strike"
                      type="number"
                      placeholder="21600"
                      value={strike}
                      onChange={(e) => setStrike(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity (Lots)</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="entry">Entry Price</Label>
                    <Input
                      id="entry"
                      type="number"
                      placeholder="150"
                      value={entry}
                      onChange={(e) => setEntry(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>

            {/* Rule Validation */}
            {tradeType && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  {tradeType === 'notrade' ? (
                    <div className="space-y-1">
                      <p className="font-medium">Excellent choice!</p>
                      <p className="text-sm">NO-TRADE is a valid decision when market conditions are unclear.</p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="font-medium">Rule Check:</p>
                      <ul className="text-sm space-y-1">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          Trade aligns with current market regime
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                          Risk within 2% of capital limit
                        </li>
                        <li className="flex items-center gap-2">
                          <AlertCircle className="h-4 w-4 text-warning" />
                          Consider multi-timeframe confirmation
                        </li>
                      </ul>
                    </div>
                  )}
                </AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={!tradeType}>
              {tradeType === 'notrade' ? 'Record NO-TRADE Decision' : 'Submit Paper Trade'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Trade History */}
      <Card>
        <CardHeader>
          <CardTitle>Trade History</CardTitle>
          <CardDescription>Review your paper trades and AI feedback</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Strike</TableHead>
                <TableHead>Entry/Exit</TableHead>
                <TableHead>P&L</TableHead>
                <TableHead>Discipline</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tradeHistory.map((trade) => (
                <TableRow key={trade.id}>
                  <TableCell>{trade.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                      trade.type === 'CALL' ? 'default' :
                      trade.type === 'PUT' ? 'secondary' : 'outline'
                    }>
                      {trade.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{trade.strike || '-'}</TableCell>
                  <TableCell>
                    {trade.entry && trade.exit ? `${trade.entry} / ${trade.exit}` : '-'}
                  </TableCell>
                  <TableCell>
                    {trade.pnl !== 0 ? (
                      <div className={`flex items-center gap-1 ${trade.pnl > 0 ? 'text-success' : 'text-destructive'}`}>
                        {trade.pnl > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        ₹{Math.abs(trade.pnl)}
                      </div>
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell>
                    {trade.rulesFollowed ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : (
                      <XCircle className="h-4 w-4 text-destructive" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="mt-6 space-y-4">
            <h3 className="font-medium">AI Feedback on Recent Trades:</h3>
            {tradeHistory.slice(0, 3).map((trade) => (
              <div key={trade.id} className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{trade.date} - {trade.type}</p>
                    <p className="text-sm text-muted-foreground mt-1">{trade.aiFeedback}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>30-Day Summary</CardTitle>
          <CardDescription>Discipline-focused performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Total Decisions</div>
              <div className="text-3xl font-medium">42</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">NO-TRADE %</div>
              <div className="text-3xl font-medium text-primary">43%</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Rules Followed</div>
              <div className="text-3xl font-medium text-success">89%</div>
            </div>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Avg Risk/Trade</div>
              <div className="text-3xl font-medium">1.5%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
