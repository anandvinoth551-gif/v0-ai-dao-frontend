"use client"

import { motion } from "framer-motion"
import { MainLayout } from "@/components/layout/main-layout"
import { AIExplanationList } from "@/components/ai-explanation-list"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Sparkles, TrendingUp, Users, Shield, Lightbulb } from "lucide-react"

const aiFeatures = [
  {
    title: "Smart Analysis",
    description: "AI analyzes complex proposals and breaks them down into understandable insights",
    icon: Brain,
    color: "from-blue-500 to-purple-600",
  },
  {
    title: "Risk Assessment",
    description: "Automated risk evaluation for governance decisions and treasury management",
    icon: Shield,
    color: "from-green-500 to-blue-600",
  },
  {
    title: "Trend Prediction",
    description: "Predictive analytics for proposal outcomes and community sentiment",
    icon: TrendingUp,
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Community Insights",
    description: "Understanding member behavior and participation patterns",
    icon: Users,
    color: "from-orange-500 to-red-600",
  },
]

const aiStats = [
  {
    title: "Explanations Generated",
    value: "2,156",
    change: "+45%",
    description: "This month",
  },
  {
    title: "Accuracy Rate",
    value: "94%",
    change: "+2%",
    description: "Verified predictions",
  },
  {
    title: "Users Helped",
    value: "1,089",
    change: "+23%",
    description: "Active users",
  },
  {
    title: "Topics Covered",
    value: "127",
    change: "+8",
    description: "Unique subjects",
  },
]

export default function AIPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-bold">AI Assistant</h1>
            <Badge className="bg-gradient-accent text-primary-foreground">
              <Sparkles className="h-3 w-3 mr-1" />
              Powered by Advanced AI
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Get intelligent explanations and insights to make informed DAO decisions.
          </p>
        </motion.div>

        {/* AI Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/20 transition-all duration-300 group">
                  <CardHeader className="text-center">
                    <div
                      className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-r ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* AI Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aiStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="bg-gradient-secondary border-primary/20 hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold mb-1">{stat.value}</p>
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-xs text-green-500">{stat.change}</span>
                      <span className="text-xs text-muted-foreground">{stat.description}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* AI Explanations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <AIExplanationList />
        </motion.div>

        {/* How It Works */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Card className="bg-gradient-secondary border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center">
                <Lightbulb className="h-6 w-6 mr-2 text-primary" />
                How AI Explanations Work
              </CardTitle>
              <CardDescription>Understanding our AI-powered insight generation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <h4 className="font-semibold mb-2">Data Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    AI analyzes proposal content, historical data, and community sentiment
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <h4 className="font-semibold mb-2">Insight Generation</h4>
                  <p className="text-sm text-muted-foreground">
                    Complex information is processed and simplified into clear explanations
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <h4 className="font-semibold mb-2">Personalized Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    Insights are tailored to your experience level and interests
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  )
}
