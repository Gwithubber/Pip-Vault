import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, Zap, Shield, BarChart3, Brain, Rocket, Users, Target, Activity, Lock, Database, Cpu } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Advanced Indicators",
      description: "Professional-grade technical indicators with customizable parameters and real-time analysis.",
      details: "Over 500+ indicators including RSI, MACD, Bollinger Bands, and custom proprietary algorithms."
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Expert Advisors",
      description: "AI-powered trading bots and automated strategies to maximize your trading potential.",
      details: "Machine learning algorithms that adapt to market conditions and optimize trading strategies."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast Execution",
      description: "Ultra-low latency execution and real-time market data processing.",
      details: "Sub-millisecond execution times with direct market access and co-location servers."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Bank-Grade Security",
      description: "Military-grade encryption and security protocols to protect your trading data.",
      details: "256-bit SSL encryption, two-factor authentication, and cold storage for sensitive data."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Advanced Analytics",
      description: "Comprehensive performance analytics and backtesting capabilities.",
      details: "Historical backtesting with up to 20 years of data and Monte Carlo simulations."
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Market Edge Technology",
      description: "Stay ahead with cutting-edge algorithms and market intelligence.",
      details: "Real-time sentiment analysis, news integration, and predictive modeling."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Risk Management",
      description: "Advanced risk management tools to protect your capital.",
      details: "Stop-loss automation, position sizing calculators, and portfolio risk analysis."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Real-Time Monitoring",
      description: "24/7 market monitoring with instant alerts and notifications.",
      details: "Push notifications, SMS alerts, and email updates for critical market events."
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Secure API Access",
      description: "Secure API connections to all major brokers and exchanges.",
      details: "REST and WebSocket APIs with OAuth 2.0 authentication and rate limiting."
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Data Management",
      description: "Comprehensive data management and storage solutions.",
      details: "Cloud-based storage with automatic backups and data synchronization."
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "High-Performance Computing",
      description: "Distributed computing power for complex calculations.",
      details: "GPU acceleration for machine learning and parallel processing capabilities."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Features",
      description: "Connect with other traders and share strategies.",
      details: "Strategy marketplace, social trading features, and expert trader insights."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Cutting-Edge Features
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Discover the comprehensive suite of tools and technologies that make Pip-Vault 
            the most advanced trading platform in the industry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-gray-900/50 border-green-500/20 hover:border-green-500/40 transition-all duration-300 backdrop-blur-sm group hover:bg-gray-800/50">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-green-400">
                    {feature.icon}
                  </div>
                </div>
                <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 leading-relaxed mb-3">{feature.description}</p>
                <p className="text-green-400/70 text-sm leading-relaxed">{feature.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Statistics */}
        <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Platform Performance
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">&lt;1ms</div>
              <div className="text-gray-400">Latency</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">500+</div>
              <div className="text-gray-400">Indicators</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
              <div className="text-gray-400">Support</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}