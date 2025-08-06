import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Brain, Bot, Cpu, Target, TrendingUp, Shield, Zap, Star, Play, Settings } from 'lucide-react';

export default function ExpertAdvisorsPage() {
  const advisorCategories = [
    {
      name: "Scalping Bots",
      description: "High-frequency trading bots optimized for short-term profits",
      count: 45,
      color: "green",
      advisors: [
        { name: "Lightning Scalper", winRate: 94, monthlyReturn: 12.5, riskLevel: "Low" },
        { name: "Quantum Scalp", winRate: 91, monthlyReturn: 15.2, riskLevel: "Medium" },
        { name: "Nano Trader", winRate: 88, monthlyReturn: 18.7, riskLevel: "Medium" }
      ]
    },
    {
      name: "Trend Following",
      description: "AI bots that identify and capitalize on market trends",
      count: 38,
      color: "blue",
      advisors: [
        { name: "Trend Master AI", winRate: 87, monthlyReturn: 22.3, riskLevel: "Low" },
        { name: "Momentum Hunter", winRate: 83, monthlyReturn: 28.1, riskLevel: "Medium" },
        { name: "Wave Rider Pro", winRate: 79, monthlyReturn: 35.4, riskLevel: "High" }
      ]
    },
    {
      name: "News Trading",
      description: "Bots that trade based on real-time news and market sentiment",
      count: 24,
      color: "purple",
      advisors: [
        { name: "News Flash Bot", winRate: 92, monthlyReturn: 16.8, riskLevel: "Medium" },
        { name: "Sentiment Analyzer", winRate: 89, monthlyReturn: 19.5, riskLevel: "Medium" },
        { name: "Event Trader", winRate: 85, monthlyReturn: 24.2, riskLevel: "High" }
      ]
    },
    {
      name: "Grid Trading",
      description: "Strategic grid bots for sideways and volatile markets",
      count: 32,
      color: "orange",
      advisors: [
        { name: "Smart Grid AI", winRate: 78, monthlyReturn: 14.6, riskLevel: "Low" },
        { name: "Adaptive Grid", winRate: 74, monthlyReturn: 18.9, riskLevel: "Medium" },
        { name: "Quantum Grid", winRate: 71, monthlyReturn: 26.3, riskLevel: "High" }
      ]
    }
  ];

  const featuredAdvisors = [
    {
      name: "Alpha Genesis AI",
      description: "Our most advanced AI trading bot using deep learning and neural networks to predict market movements with unprecedented accuracy.",
      performance: {
        winRate: 96,
        monthlyReturn: 34.7,
        maxDrawdown: 4.2,
        sharpeRatio: 2.8
      },
      features: ["Deep Learning", "Multi-Asset", "Risk Management", "24/7 Trading"],
      badge: "Premium AI",
      users: "12K+"
    },
    {
      name: "Quantum Arbitrage",
      description: "Revolutionary arbitrage bot that exploits price differences across multiple exchanges using quantum computing algorithms.",
      performance: {
        winRate: 98,
        monthlyReturn: 28.3,
        maxDrawdown: 2.1,
        sharpeRatio: 3.2
      },
      features: ["Quantum Computing", "Multi-Exchange", "Ultra-Low Risk", "Instant Execution"],
      badge: "Quantum Tech",
      users: "8.5K+"
    },
    {
      name: "Neural Forex Master",
      description: "Specialized forex trading AI that analyzes economic indicators, central bank policies, and global market sentiment.",
      performance: {
        winRate: 93,
        monthlyReturn: 31.2,
        maxDrawdown: 5.8,
        sharpeRatio: 2.6
      },
      features: ["Economic Analysis", "Central Bank Tracking", "Currency Correlation", "Global Sentiment"],
      badge: "Forex Specialist",
      users: "15K+"
    }
  ];

  const getRiskColor = (risk: string) => {
    const colors = {
      "Low": "text-green-400 bg-green-500/20",
      "Medium": "text-yellow-400 bg-yellow-500/20",
      "High": "text-red-400 bg-red-500/20"
    };
    return colors[risk as keyof typeof colors] || colors["Low"];
  };

  const getCategoryColor = (color: string) => {
    const colors = {
      green: "border-green-500/30 bg-green-500/5",
      blue: "border-blue-500/30 bg-blue-500/5",
      purple: "border-purple-500/30 bg-purple-500/5",
      orange: "border-orange-500/30 bg-orange-500/5"
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Expert Advisors
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Deploy AI-powered trading bots and automated strategies that never sleep. 
            Our expert advisors use cutting-edge machine learning to maximize your trading potential.
          </p>
        </div>

        {/* Featured Expert Advisors */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Featured AI Trading Bots
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {featuredAdvisors.map((advisor, index) => (
              <Card key={index} className="bg-gradient-to-br from-gray-900/90 to-gray-800/70 border-green-500/30 hover:border-green-500/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <Brain className="w-3 h-3 mr-1" />
                      {advisor.badge}
                    </Badge>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-yellow-400 text-sm">4.9</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl text-white flex items-center">
                    <Bot className="w-5 h-5 mr-2 text-green-400" />
                    {advisor.name}
                  </CardTitle>
                  <p className="text-gray-400 text-sm">{advisor.users} active users</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-6 leading-relaxed">{advisor.description}</p>
                  
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-green-400">{advisor.performance.winRate}%</div>
                      <div className="text-xs text-gray-400">Win Rate</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-green-400">{advisor.performance.monthlyReturn}%</div>
                      <div className="text-xs text-gray-400">Monthly Return</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-blue-400">{advisor.performance.maxDrawdown}%</div>
                      <div className="text-xs text-gray-400">Max Drawdown</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-purple-400">{advisor.performance.sharpeRatio}</div>
                      <div className="text-xs text-gray-400">Sharpe Ratio</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {advisor.features.map((feature, fIndex) => (
                      <Badge key={fIndex} variant="outline" className="text-xs border-green-500/30 text-green-400">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black">
                      <Play className="w-4 h-4 mr-2" />
                      Deploy Now
                    </Button>
                    <Button size="sm" variant="outline" className="border-green-500/30 text-green-400 hover:bg-green-500/10">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Advisor Categories */}
        <div className="space-y-12">
          {advisorCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold flex items-center">
                  <Target className="w-6 h-6 mr-3 text-green-400" />
                  {category.name}
                  <Badge className="ml-3 bg-gray-800 text-gray-300">
                    {category.count} bots
                  </Badge>
                </h3>
              </div>
              <p className="text-gray-400 mb-6">{category.description}</p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {category.advisors.map((advisor, index) => (
                  <Card key={index} className={`${getCategoryColor(category.color)} border transition-all duration-300 hover:scale-105 backdrop-blur-sm`}>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center">
                          <Cpu className="w-5 h-5 text-green-400" />
                        </div>
                        <Badge className={`${getRiskColor(advisor.riskLevel)} text-xs`}>
                          {advisor.riskLevel} Risk
                        </Badge>
                      </div>
                      <CardTitle className="text-lg text-white">{advisor.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Win Rate:</span>
                          <span className="text-green-400 font-semibold">{advisor.winRate}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 text-sm">Monthly Return:</span>
                          <span className="text-green-400 font-semibold">{advisor.monthlyReturn}%</span>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-4 bg-gradient-to-r from-green-500/20 to-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-500/30">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Start Automated Trading Today
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Deploy AI-powered trading bots that work 24/7 to maximize your profits while you sleep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8">
              <Brain className="w-5 h-5 mr-2" />
              Deploy Your First Bot
            </Button>
            <Button size="lg" variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10 px-8">
              <Shield className="w-5 h-5 mr-2" />
              Risk-Free Demo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}