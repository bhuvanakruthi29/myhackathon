import { NavigationHeader } from "@/components/navigation-header";
import { MobileNavigation } from "@/components/mobile-navigation";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function TeacherAnalytics() {
  const [selectedGrade, setSelectedGrade] = useState("8");

  const { data: analytics, isLoading } = useQuery<any>({
    queryKey: ["/api/analytics/class", selectedGrade],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="h-32 bg-muted rounded"></div>
              <div className="h-32 bg-muted rounded"></div>
              <div className="h-32 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="font-heading font-bold text-3xl text-primary mb-2">
              Class Analytics
            </h1>
            <p className="text-muted-foreground">
              Monitor student progress and engagement metrics
            </p>
          </div>
          <Select value={selectedGrade} onValueChange={setSelectedGrade}>
            <SelectTrigger className="w-32" data-testid="select-grade">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="6">Grade 6</SelectItem>
              <SelectItem value="7">Grade 7</SelectItem>
              <SelectItem value="8">Grade 8</SelectItem>
              <SelectItem value="9">Grade 9</SelectItem>
              <SelectItem value="10">Grade 10</SelectItem>
              <SelectItem value="11">Grade 11</SelectItem>
              <SelectItem value="12">Grade 12</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {analytics ? (
          <div className="space-y-6">
            {/* Metrics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-primary">Average Engagement</span>
                    <i className="fas fa-chart-line text-primary"></i>
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1" data-testid="text-engagement">
                    {Math.round(analytics.engagement)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Class participation rate</div>
                </CardContent>
              </Card>

              <Card className="bg-success/5 border-success/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-success">Completion Rate</span>
                    <i className="fas fa-check-circle text-success"></i>
                  </div>
                  <div className="text-2xl font-bold text-success mb-1" data-testid="text-completion">
                    {Math.round(analytics.completion)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Games completed</div>
                </CardContent>
              </Card>

              <Card className="bg-secondary/5 border-secondary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-secondary">Avg. Time Spent</span>
                    <i className="fas fa-clock text-secondary"></i>
                  </div>
                  <div className="text-2xl font-bold text-secondary mb-1" data-testid="text-time">
                    {Math.round(analytics.averageTimeSpent)} min
                  </div>
                  <div className="text-xs text-muted-foreground">Per session</div>
                </CardContent>
              </Card>
            </div>

            {/* Student Progress Table */}
            <Card>
              <CardHeader>
                <CardTitle>Student Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full" data-testid="table-students">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Student</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Progress</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Points</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Last Active</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.students.map((student: any, index: number) => (
                        <tr key={student.id} className="border-b border-border/50" data-testid={`row-student-${index}`}>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                                <span className="text-sm font-medium text-accent-foreground">
                                  {student.firstName[0]}{student.lastName[0]}
                                </span>
                              </div>
                              <span className="font-medium" data-testid={`text-student-name-${index}`}>
                                {student.firstName} {student.lastName}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-20 bg-muted rounded-full h-2">
                                <div 
                                  className="bg-success h-2 rounded-full progress-bar" 
                                  style={{ width: `${Math.round(student.progress)}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-muted-foreground" data-testid={`text-progress-${index}`}>
                                {Math.round(student.progress)}%
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-medium" data-testid={`text-points-${index}`}>
                              {student.points}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-muted-foreground" data-testid={`text-last-active-${index}`}>
                              {new Date(student.lastActive).toLocaleDateString()}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">No analytics data available for Grade {selectedGrade}</p>
            </CardContent>
          </Card>
        )}
      </div>

      <MobileNavigation />
    </div>
  );
}
