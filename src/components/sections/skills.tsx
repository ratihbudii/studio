'use client';

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { skills } from '@/lib/data';
import { ChartTooltipContent } from '@/components/ui/chart';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Skill
            </span>
            <span className="font-bold text-muted-foreground">{label}</span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Proficiency
            </span>
            <span className="font-bold text-foreground">{`${payload[0].value}%`}</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default function Skills() {
  const skillCategories = Object.keys(skills) as (keyof typeof skills)[];

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My proficiency in various technologies and tools.
          </p>
        </div>

        <Card className="mx-auto mt-12 max-w-4xl">
          <CardContent className="p-4 sm:p-6">
            <Tabs defaultValue={skillCategories[0]} className="w-full">
              <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
                {skillCategories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
              {skillCategories.map((category) => (
                <TabsContent key={category} value={category}>
                  <div className="h-96 w-full pt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={skills[category]}
                        layout="vertical"
                        margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                      >
                        <XAxis type="number" hide />
                        <YAxis
                          dataKey="name"
                          type="category"
                          tickLine={false}
                          axisLine={false}
                          tick={{ fill: 'hsl(var(--foreground))', fontSize: 14 }}
                          width={120}
                        />
                        <Tooltip
                          cursor={{ fill: 'hsl(var(--muted))' }}
                          content={<CustomTooltip />}
                        />
                        <Bar
                          dataKey="level"
                          fill="hsl(var(--primary))"
                          radius={[0, 4, 4, 0]}
                          background={{ fill: 'hsl(var(--secondary))', radius: 4 }}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
