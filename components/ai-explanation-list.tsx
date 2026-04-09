"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Brain,
  Search,
  BookOpen,
  TrendingUp,
  Users,
  Shield,
  Lightbulb,
  Clock,
  Star,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { getAIExplanations, type AIExplanation } from "@/lib/api"
import { cn } from "@/lib/utils"

const complexityConfig = {
  beginner: { color: "text-green-500", bg: "bg-green-500/10", label: "Beginner" },
  intermediate: { color: "text-yellow-500", bg: "bg-yellow-500/10", label: "Intermediate" },
  advanced: { color: "text-red-500", bg: "bg-red-500/10", label: "Advanced" },
}

const categoryIcons = {
  governance: Users,
  treasury: TrendingUp,
  security: Shield,
  community: BookOpen,
  proposals: Lightbulb,
}

export function AIExplanationList() {
  const [explanations, setExplanations] = useState<AIExplanation[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedComplexity, setSelectedComplexity] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set())

  useEffect(() => {
    loadExplanations()
  }, [])

  const loadExplanations = async () => {
    setLoading(true)
    try {
      const data = await getAIExplanations()
      setExplanations(data)
    } catch (error) {
      console.error("Failed to load AI explanations:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleExpanded = (id: number) => {
    setExpandedCards((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const getFilteredExplanations = () => {
    return explanations.filter((explanation) => {
      const matchesSearch =
        searchQuery === "" ||
        explanation.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        explanation.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        explanation.explanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        explanation.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesComplexity = selectedComplexity === "all" || explanation.complexity === selectedComplexity

      const matchesCategory =
        selectedCategory === "all" ||
        explanation.tags.some((tag) => tag.toLowerCase().includes(selectedCategory.toLowerCase()))

      return matchesSearch && matchesComplexity && matchesCategory
    })
  }

  const getUniqueCategories = () => {
    const categories = new Set<string>()
    explanations.forEach((explanation) => {
      explanation.tags.forEach((tag) => categories.add(tag))
    })
    return Array.from(categories)
  }

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-muted rounded w-1/3" />
              <div className="h-3 bg-muted rounded w-1/2" />
            </CardHeader>
            <CardContent>
              <div className="h-20 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <Brain className="h-6 w-6 mr-2 text-primary" />
            AI Explanations
          </h2>
          <p className="text-muted-foreground">Get intelligent insights on DAO concepts and proposals</p>
        </div>
        <Badge className="bg-gradient-accent text-primary-foreground">
          <Sparkles className="h-3 w-3 mr-1" />
          {explanations.length} Insights Available
        </Badge>
      </div>

      {/* Search and Filters */}
      <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search explanations, topics, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Tabs value={selectedComplexity} onValueChange={setSelectedComplexity}>
                <TabsList className="bg-muted/50">
                  <TabsTrigger value="all" className="text-xs">
                    All Levels
                  </TabsTrigger>
                  <TabsTrigger value="beginner" className="text-xs">
                    Beginner
                  </TabsTrigger>
                  <TabsTrigger value="intermediate" className="text-xs">
                    Intermediate
                  </TabsTrigger>
                  <TabsTrigger value="advanced" className="text-xs">
                    Advanced
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-1 text-xs bg-muted/50 border border-border rounded-md"
              >
                <option value="all">All Categories</option>
                {getUniqueCategories().map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Explanations List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {getFilteredExplanations().map((explanation, index) => {
            const config = complexityConfig[explanation.complexity]
            const isExpanded = expandedCards.has(explanation.id)
            const previewText = explanation.explanation.slice(0, 200) + "..."

            return (
              <motion.div
                key={explanation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/20 transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={cn("text-xs", config.bg, config.color)}>{config.label}</Badge>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            {formatTimestamp(explanation.timestamp)}
                          </Badge>
                        </div>

                        <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                          {explanation.topic}
                        </CardTitle>

                        <CardDescription className="text-sm font-medium text-foreground/80 mb-3">
                          {explanation.question}
                        </CardDescription>

                        <div className="flex flex-wrap gap-1">
                          {explanation.tags.map((tag) => {
                            const IconComponent = categoryIcons[tag as keyof typeof categoryIcons] || BookOpen
                            return (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                <IconComponent className="h-3 w-3 mr-1" />
                                {tag}
                              </Badge>
                            )
                          })}
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(explanation.id)}
                        className="ml-4 hover:bg-primary/10"
                      >
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <AnimatePresence mode="wait">
                      {isExpanded ? (
                        <motion.div
                          key="full"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="prose prose-sm max-w-none text-foreground/90 leading-relaxed">
                            {explanation.explanation}
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <Brain className="h-4 w-4" />
                              <span>AI-generated explanation</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-500" />
                              <span className="text-xs text-muted-foreground">Helpful insight</span>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="preview"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <p className="text-sm text-foreground/80 leading-relaxed">{previewText}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleExpanded(explanation.id)}
                            className="mt-2 p-0 h-auto text-primary hover:text-primary/80"
                          >
                            Read more
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {getFilteredExplanations().length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No explanations found</h3>
            <p className="text-muted-foreground">
              {searchQuery || selectedComplexity !== "all" || selectedCategory !== "all"
                ? "Try adjusting your search or filters."
                : "AI explanations will appear here as they become available."}
            </p>
          </motion.div>
        )}
      </div>

      {/* Quick Stats */}
      <Card className="bg-gradient-secondary border-primary/20">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">
                {explanations.filter((e) => e.complexity === "beginner").length}
              </div>
              <p className="text-sm text-muted-foreground">Beginner Explanations</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">94%</div>
              <p className="text-sm text-muted-foreground">Average Accuracy</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">{getUniqueCategories().length}</div>
              <p className="text-sm text-muted-foreground">Categories Covered</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
