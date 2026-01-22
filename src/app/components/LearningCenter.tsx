import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import {  
  Lock,
  CheckCircle2,
  Play,
  BookOpen,
  Clock,
  Award,
} from 'lucide-react';

const lessons = {
  beginner: [
    { id: 1, title: 'What is Option Trading?', duration: '15 min', completed: true, locked: false },
    { id: 2, title: 'Understanding CALL and PUT Options', duration: '20 min', completed: true, locked: false },
    { id: 3, title: 'Why Most Option Buyers Lose Money', duration: '25 min', completed: false, locked: false },
    { id: 4, title: 'The Power of NO-TRADE Decision', duration: '18 min', completed: false, locked: false },
    { id: 5, title: 'Position Sizing for Beginners', duration: '22 min', completed: false, locked: true },
  ],
  intermediate: [
    { id: 6, title: 'Multi-Timeframe Analysis', duration: '30 min', completed: false, locked: false },
    { id: 7, title: 'Understanding Market Regimes', duration: '28 min', completed: false, locked: false },
    { id: 8, title: 'Risk Management Strategies', duration: '35 min', completed: false, locked: true },
    { id: 9, title: 'Reading Market Sentiment', duration: '25 min', completed: false, locked: true },
    { id: 10, title: 'Building a Trading Plan', duration: '40 min', completed: false, locked: true },
  ],
  advanced: [
    { id: 11, title: 'Advanced Option Greeks', duration: '45 min', completed: false, locked: true },
    { id: 12, title: 'Volatility Analysis & VIX', duration: '38 min', completed: false, locked: true },
    { id: 13, title: 'Psychology of Discipline', duration: '32 min', completed: false, locked: true },
    { id: 14, title: 'Building Systems, Not Setups', duration: '50 min', completed: false, locked: true },
    { id: 15, title: 'Professional Risk Management', duration: '55 min', completed: false, locked: true },
  ],
};

export function LearningCenter() {
  const [activeTab, setActiveTab] = useState('beginner');

  const calculateProgress = (level: keyof typeof lessons) => {
    const levelLessons = lessons[level];
    const completed = levelLessons.filter(l => l.completed).length;
    return (completed / levelLessons.length) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-medium mb-2">Learning Center</h1>
        <p className="text-muted-foreground">
          Build your trading knowledge step by step. Complete lessons to unlock advanced content.
        </p>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Your Learning Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Beginner</span>
                <span className="text-sm text-muted-foreground">{Math.round(calculateProgress('beginner'))}%</span>
              </div>
              <Progress value={calculateProgress('beginner')} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Intermediate</span>
                <span className="text-sm text-muted-foreground">{Math.round(calculateProgress('intermediate'))}%</span>
              </div>
              <Progress value={calculateProgress('intermediate')} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Advanced</span>
                <span className="text-sm text-muted-foreground">{Math.round(calculateProgress('advanced'))}%</span>
              </div>
              <Progress value={calculateProgress('advanced')} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lessons Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="beginner">Beginner</TabsTrigger>
          <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        {Object.entries(lessons).map(([level, levelLessons]) => (
          <TabsContent key={level} value={level} className="space-y-4">
            {levelLessons.map((lesson) => (
              <Card key={lesson.id} className={lesson.locked ? 'opacity-60' : ''}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        {lesson.completed && (
                          <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                        )}
                        {!lesson.completed && !lesson.locked && (
                          <BookOpen className="h-5 w-5 text-primary flex-shrink-0" />
                        )}
                        {lesson.locked && (
                          <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        )}
                        <h3 className="font-medium">{lesson.title}</h3>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground ml-8">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {lesson.duration}
                        </div>
                        {lesson.completed && (
                          <Badge variant="secondary" className="text-xs">
                            Completed
                          </Badge>
                        )}
                        {lesson.locked && (
                          <Badge variant="outline" className="text-xs">
                            Complete previous lessons to unlock
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button
                      disabled={lesson.locked}
                      variant={lesson.completed ? 'outline' : 'default'}
                    >
                      {lesson.completed ? (
                        <>Review</>
                      ) : (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Start
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        ))}
      </Tabs>

      {/* Certification Preview */}
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Earn Your Certificate
          </CardTitle>
          <CardDescription>
            Complete all lessons in a level to earn a certificate of completion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="h-24 w-24 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
              <Award className="h-12 w-12 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">
                Certificates demonstrate your commitment to learning disciplined trading. Share them on LinkedIn or add them to your profile.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
