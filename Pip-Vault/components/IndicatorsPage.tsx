import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { BarChart3, TrendingUp, Activity, Target, Zap, Star } from 'lucide-react';

export default function IndicatorsPage() {
  const indicatorCategories = [
    {
      category: "Trend Indicators",
      color: "green",
      indicators: [
        { name: "Moving Average Convergence Divergence", short: "MACD Pro", rating: 4.9, users: "45K+" },
        { name: "Bollinger Bands Advanced", short: "BB Advanced", rating: 4.8, users: "38K+" },
        { name: "Ichimoku Cloud Elite", short: "Ichimoku Elite", rating: 4.7, users: "32K+" },
        { name: "Parabolic SAR Enhanced", short: "PSAR Enhanced", rating: 4.6, users: "28K+" }
      ]
    },
    {
      category: "Momentum Indicators",
      color: "blue",
      indicators: [
        { name: "Relative Strength Index Pro", short: "RSI Pro", rating: 4.9, users: "52K+" },
        { name: "Stochastic Oscillator Elite", short: "Stochastic Elite", rating: 4.8, users: "41K+" },
        { name: "Williams %R Advanced", short: "Williams %R", rating: 4.7, users: "35K+" },
        { name: "Commodity Channel Index", short: "CCI Pro", rating: 4.6, users: "29K+" }
      ]
    },
    {
      category: "Volume Indicators",
      color: "purple",
      indicators: [
        { name: "Volume Profile Professional", short: "Volume Profile", rating: 4.9, users: "47K+" },
        { name: "On Balance Volume Elite", short: "OBV Elite", rating: 4.8, users: "39K+" },
        { name: "Accumulation Distribution", short: "A/D Line", rating: 4.7, users: "33K+" },
        { name: "Money Flow Index Pro", short: "MFI Pro", rating: 4.6, users: "31K+" }
      ]
    },
    {
      category: "Volatility Indicators",
      color: "red",
      indicators: [
        { name: "Average True Range Elite", short: "ATR Elite", rating: 4.9, users: "44K+" },
        { name: "Volatility Index Advanced", short: "VIX Advanced", rating: 4.8, users: "37K+" },
        { name: "Standard Deviation Pro", short: "StdDev Pro", rating: 4.7, users: "30K+" },
        { name: "Chaikin Volatility", short: "Chaikin Vol", rating: 4.6, users: "26K+" }
      ]
    }
  ];

  const featuredIndicators = [
    {
      name: "Smart Money Index",
      description: "AI-powered indicator that tracks institutional money flow and smart money movements.",
      features: ["Real-time institutional tracking", "Smart money alerts", "Volume analysis", "Price action detection"],
      badge: "AI Powered"
    },
    {
      name: "Fibonacci Quantum",
      description: "Advanced Fibonacci retracement tool with quantum analysis and predictive modeling.",
      features: ["Quantum calculations", "Multiple timeframe analysis", "Auto-detection", "Predictive levels"],
      badge: "Quantum Tech"
    },
    {
      name: "Neural Network RSI",
      description: "Machine learning enhanced RSI with neural network predictions and adaptive periods.",
      features: ["Neural network AI", "Adaptive periods", "Prediction models", "Multi-asset analysis"],
      badge: "Machine Learning"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: "border-green-500/30 bg-green-500/10 text-green-400",
      blue: "border-blue-500/30 bg-blue-500/10 text-blue-400",
      purple: "border-purple-500/30 bg-purple-500/10 text-purple-400",
      red: "border-red-500/30 bg-red-500/10 text-red-400"
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Professional Indicators
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Access our comprehensive library of 500+ professional trading indicators, 
            enhanced with AI and machine learning capabilities.
          </p>
        </div>

        {/* Featured Indicators */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Featured AI-Enhanced Indicators
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredIndicators.map((indicator, index) => (
              <Card key={index} className="bg-gradient-to-br from-gray-900/80 to-gray-800/60 border-green-500/30 hover:border-green-500/50 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      {indicator.badge}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-yellow-400">4.9</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl text-white">{indicator.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4 leading-relaxed">{indicator.description}</p>
                  <ul className="space-y-2 mb-6">
                    {indicator.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black">
                    Try Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Indicator Categories */}
        <div className="space-y-12">
          {indicatorCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <div className={`w-4 h-4 rounded-full mr-3 ${getColorClasses(category.color).split(' ')[1]}`} />
                {category.category}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.indicators.map((indicator, index) => (
                  <Card key={index} className={`border transition-all duration-300 hover:scale-105 ${getColorClasses(category.color)} backdrop-blur-sm`}>
                    <CardHeader className="pb-3">
                      <div className="w-12 h-12 bg-gray-800/50 rounded-lg flex items-center justify-center mb-3">
                        <BarChart3 className="w-6 h-6 text-current" />
                      </div>
                      <CardTitle className="text-lg text-white">{indicator.short}</CardTitle>
                      <p className="text-sm text-gray-400">{indicator.name}</p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-yellow-400 text-sm">{indicator.rating}</span>
                        </div>
                        <span className="text-gray-400 text-sm">{indicator.users}</span>
                      </div>
                      <Button size="sm" variant="outline" className="w-full border-current text-current hover:bg-current/10">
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
            Get Access to All Indicators
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Unlock the full potential of professional trading with our complete indicator suite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8">
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-green-500 text-green-400 hover:bg-green-500/10 px-8">
              View Pricing
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}