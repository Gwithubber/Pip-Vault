import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { X, Download, Star, BarChart3, TrendingUp, Activity, Settings, Info, Users } from 'lucide-react';
import StarBorder from './StarBorder';

interface IndicatorModalProps {
  indicator: {
    name: string;
    description: string;
    category: string;
    rating: number;
    downloads: number;
    version: string;
  };
  onClose: () => void;
  onDownload?: () => void;
  isLoggedIn: boolean;
}

export default function IndicatorModal({ indicator, onClose, onDownload, isLoggedIn }: IndicatorModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const features = [
    'Real-time signal generation',
    'Customizable parameters',
    'Multi-timeframe analysis',
    'Alert notifications',
    'Backtesting compatibility',
    'Mobile app support'
  ];

  const specifications = [
    { label: 'Platform', value: 'MT4, MT5, TradingView' },
    { label: 'Type', value: indicator.category },
    { label: 'Version', value: indicator.version },
    { label: 'File Size', value: '2.4 MB' },
    { label: 'Language', value: 'MQL4/MQL5' },
    { label: 'Updated', value: 'January 2024' }
  ];

  const reviews = [
    {
      user: 'TradingPro_2024',
      rating: 5,
      comment: 'Excellent indicator! Very accurate signals and easy to use.',
      date: '2 days ago'
    },
    {
      user: 'ForexMaster',
      rating: 4,
      comment: 'Good performance overall, helped improve my trading results.',
      date: '1 week ago'
    },
    {
      user: 'ChartAnalyst',
      rating: 5,
      comment: 'Best indicator in this category. Highly recommended!',
      date: '2 weeks ago'
    }
  ];

  const handleDownload = () => {
    if (!isLoggedIn) {
      // This would typically trigger a login modal
      alert('Please log in to download indicators');
      return;
    }
    
    if (onDownload) {
      onDownload();
    }
    
    // Simulate download
    const link = document.createElement('a');
    link.href = `data:text/plain;charset=utf-8,${encodeURIComponent('// ' + indicator.name + ' Indicator\n// Version: ' + indicator.version + '\n// This is a sample indicator file')}`;
    link.download = `${indicator.name.replace(/\s+/g, '_')}_v${indicator.version}.mq4`;
    link.click();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <StarBorder intensity="medium" speed="medium" className="w-full max-w-4xl max-h-[90vh]">
        <Card className="bg-gray-900/90 border-green-500/30 backdrop-blur-md">
          <CardHeader className="flex flex-row items-start justify-between pb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-white">{indicator.name}</CardTitle>
                  <div className="flex items-center space-x-4 mt-1">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      {indicator.category}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < indicator.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                        />
                      ))}
                      <span className="text-sm text-gray-400 ml-1">({indicator.rating}/5)</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-400 leading-relaxed">{indicator.description}</p>
              
              <div className="flex items-center space-x-6 mt-4 text-sm text-gray-400">
                <div className="flex items-center space-x-1">
                  <Download className="w-4 h-4" />
                  <span>{indicator.downloads.toLocaleString()} downloads</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>1,247 users</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Activity className="w-4 h-4" />
                  <span>v{indicator.version}</span>
                </div>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white h-8 w-8 p-0 ml-4"
            >
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="max-h-[60vh] overflow-y-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 mb-6 bg-gray-800/50">
                <TabsTrigger 
                  value="overview"
                  className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
                >
                  <Info className="w-4 h-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger 
                  value="features"
                  className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Features
                </TabsTrigger>
                <TabsTrigger 
                  value="specs"
                  className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Specs
                </TabsTrigger>
                <TabsTrigger 
                  value="reviews"
                  className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
                >
                  <Star className="w-4 h-4 mr-2" />
                  Reviews
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">About This Indicator</h3>
                    <p className="text-gray-300 leading-relaxed mb-4">
                      This advanced indicator combines multiple technical analysis techniques to provide 
                      accurate buy and sell signals. It's designed for both beginners and experienced 
                      traders who want to improve their trading performance.
                    </p>
                    
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <h4 className="text-green-400 font-semibold mb-2">✨ Key Benefits</h4>
                      <ul className="text-sm text-gray-300 space-y-1">
                        <li>• Increased trading accuracy by 23%</li>
                        <li>• Reduced false signals compared to standard indicators</li>
                        <li>• Works across all major currency pairs and timeframes</li>
                        <li>• Easy installation and setup process</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Performance Metrics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-400 mb-1">87%</div>
                        <div className="text-sm text-gray-400">Accuracy Rate</div>
                        <Progress value={87} className="mt-2" />
                      </div>
                      <div className="bg-gray-800/50 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-400 mb-1">2.3</div>
                        <div className="text-sm text-gray-400">Profit Factor</div>
                        <Progress value={76} className="mt-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="features">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Features & Capabilities</h3>
                  <div className="grid gap-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-6">
                    <h4 className="text-blue-400 font-semibold mb-2">🔧 Customization Options</h4>
                    <p className="text-sm text-gray-300">
                      Fully customizable parameters including period settings, signal sensitivity, 
                      color schemes, and alert preferences. Works with any trading strategy.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="specs">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Technical Specifications</h3>
                  <div className="grid gap-3">
                    {specifications.map((spec, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-800/30 rounded-lg">
                        <span className="text-gray-400">{spec.label}</span>
                        <span className="text-white font-medium">{spec.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                    <h4 className="text-orange-400 font-semibold mb-2">⚠️ System Requirements</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• MetaTrader 4 build 1220 or higher</li>
                      <li>• MetaTrader 5 build 3200 or higher</li>
                      <li>• Minimum 4GB RAM recommended</li>
                      <li>• Windows 7/8/10/11 or Wine for Linux/Mac</li>
                    </ul>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">User Reviews</h3>
                    <div className="text-sm text-gray-400">
                      {reviews.length} reviews • Average: {indicator.rating}/5
                    </div>
                  </div>

                  <div className="space-y-4">
                    {reviews.map((review, index) => (
                      <div key={index} className="bg-gray-800/30 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-white font-medium">{review.user}</span>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-xs text-gray-500">{review.date}</span>
                        </div>
                        <p className="text-gray-300 text-sm">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="mt-8 pt-6 border-t border-gray-700">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-400">
                  {isLoggedIn ? (
                    <span className="text-green-400">✓ Ready to download</span>
                  ) : (
                    <span className="text-orange-400">⚠️ Login required to download</span>
                  )}
                </div>
                <div className="flex space-x-3">
                  <Button 
                    variant="outline"
                    onClick={onClose}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    Close
                  </Button>
                  <Button 
                    onClick={handleDownload}
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Now
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );
}