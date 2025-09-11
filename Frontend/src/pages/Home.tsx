import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  LogOut, 
  BarChart3, 
  Users, 
  TrendingUp, 
  Activity,
  Calendar,
  Bell,
  Settings,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    navigate("/");
  };

  const stats = [
    { title: "Total Revenue", value: "$45,231.89", change: "+20.1%", trend: "up", icon: TrendingUp },
    { title: "Active Users", value: "2,350", change: "+180", trend: "up", icon: Users },
    { title: "Sales", value: "12,234", change: "+19%", trend: "up", icon: BarChart3 },
    { title: "Performance", value: "98.5%", change: "-0.5%", trend: "down", icon: Activity },
  ];

  const recentActivity = [
    { user: "Alex Johnson", action: "completed task", time: "2 minutes ago", avatar: "AJ" },
    { user: "Sarah Williams", action: "uploaded files", time: "1 hour ago", avatar: "SW" },
    { user: "Mike Chen", action: "joined team", time: "3 hours ago", avatar: "MC" },
    { user: "Emma Davis", action: "created project", time: "5 hours ago", avatar: "ED" },
  ];

  const menuItems = [
    { label: "Overview", value: "overview", icon: BarChart3 },
    { label: "Analytics", value: "analytics", icon: TrendingUp },
    { label: "Reports", value: "reports", icon: Activity },
    { label: "Notifications", value: "notifications", icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
      
      {/* Header */}
      <header className="relative z-10 border-b border-muted bg-background/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Dashboard
              </h1>
              
              <nav className="hidden md:flex space-x-1">
                {menuItems.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setActiveTab(item.value)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                      activeTab === item.value 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-primary rounded-full"></span>
              </Button>
              
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              
              <Avatar>
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              
              <Button 
                onClick={handleLogout}
                variant="ghost"
                className="flex items-center space-x-2 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-8">
        <div className="grid gap-6">
          {/* Welcome Section */}
          <Card className="backdrop-blur-xl bg-gradient-glass border-muted">
            <CardHeader>
              <CardTitle className="text-xl">Welcome back, John!</CardTitle>
              <CardDescription>
                Here's what's happening with your projects today.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card key={index} className="backdrop-blur-xl bg-gradient-glass border-muted hover:shadow-glow transition-all">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="flex items-center space-x-1 text-xs">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-red-500" />
                    )}
                    <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                      {stat.change}
                    </span>
                    <span className="text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Recent Activity */}
            <Card className="backdrop-blur-xl bg-gradient-glass border-muted">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your team's recent actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {activity.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{" "}
                        <span className="text-muted-foreground">{activity.action}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Progress Overview */}
            <Card className="backdrop-blur-xl bg-gradient-glass border-muted">
              <CardHeader>
                <CardTitle>Progress Overview</CardTitle>
                <CardDescription>Monthly goals completion</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Sales Target</span>
                    <span className="text-muted-foreground">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Customer Satisfaction</span>
                    <span className="text-muted-foreground">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Project Completion</span>
                    <span className="text-muted-foreground">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Team Productivity</span>
                    <span className="text-muted-foreground">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="backdrop-blur-xl bg-gradient-glass border-muted">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
                <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
                  <Users className="mr-2 h-4 w-4" />
                  Team
                </Button>
                <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Reports
                </Button>
                <Button className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Home;