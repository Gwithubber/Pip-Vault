import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import StarBorder from './StarBorder';
import { 
  BarChart3, 
  Bot, 
  Star, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Eye, 
  Play, 
  Pause, 
  Settings, 
  Plus,
  Archive,
  Heart,
  TrendingUp,
  Brain,
  Zap,
  Target,
  Activity
} from 'lucide-react';

interface SavedItem {
  id: string;
  name: string;
  type: 'indicator' | 'advisor';
  category: string;
  rating: number;
  performance?: {
    winRate?: number;
    monthlyReturn?: number;
    profit?: number;
  };
  status: 'active' | 'paused' | 'archived';
  dateAdded: string;
  isFavorite: boolean;
  description: string;
}

export default function MyVaultPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [savedItems] = useState<SavedItem[]>([
    {
      id: '1',
      name: 'RSI Divergence Pro',
      type: 'indicator',
      category: 'Momentum',
      rating: 4.9,
      performance: { profit: 15420 },
      status: 'active',
      dateAdded: '2024-01-15',
      isFavorite: true,
      description: 'Advanced RSI with divergence detection and smart alerts'
    },
    {
      id: '2',
      name: 'Alpha Genesis AI',
      type: 'advisor',
      category: 'AI Trading',
      rating: 4.8,
      performance: { winRate: 96, monthlyReturn: 34.7 },
      status: 'active',
      dateAdded: '2024-01-10',
      isFavorite: true,
      description: 'Deep learning bot with neural network predictions'
    },
    {
      id: '3',
      name: 'Volume Profile Elite',
      type: 'indicator',
      category: 'Volume',
      rating: 4.7,
      performance: { profit: 8950 },
      status: 'paused',
      dateAdded: '2024-01-08',
      isFavorite: false,
      description: 'Professional volume profile analysis tool'
    },
    {
      id: '4',
      name: 'Quantum Scalper',
      type: 'advisor',
      category: 'Scalping',
      rating: 4.6,
      performance: { winRate: 91, monthlyReturn: 15.2 },
      status: 'active',
      dateAdded: '2024-01-05',
      isFavorite: false,
      description: 'High-frequency scalping bot for quick profits'
    },
    {
      id: '5',
      name: 'Smart Money Index',
      type: 'indicator',
      category: 'Market Analysis',
      rating: 4.9,
      performance: { profit: 22100 },
      status: 'archived',
      dateAdded: '2024-01-01',
      isFavorite: true,
      description: 'AI-powered institutional money flow tracker'
    },
    {
      id: '6',
      name: 'Trend Master AI',
      type: 'advisor',
      category: 'Trend Following',
      rating: 4.5,
      performance: { winRate: 87, monthlyReturn: 22.3 },
      status: 'active',
      dateAdded: '2023-12-28',
      isFavorite: false,
      description: 'AI bot for identifying and capitalizing on trends'
    }
  ]);

  const filteredItems = savedItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category.toLowerCase() === filterCategory.toLowerCase();
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const indicators = filteredItems.filter(item => item.type === 'indicator');
  const advisors = filteredItems.filter(item => item.type === 'advisor');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="w-4 h-4 text-green-400" />;
      case 'paused': return <Pause className="w-4 h-4 text-yellow-400" />;
      case 'archived': return <Archive className="w-4 h-4 text-gray-400" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      active: 'bg-green-500/20 text-green-400 border-green-500/30',
      paused: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      archived: 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    };
    return colors[status as keyof typeof colors] || colors.active;
  };

  const getCategoryIcon = (category: string, type: string) => {
    if (type === 'advisor') {
      return <Bot className="w-5 h-5 text-green-400" />;
    }
    
    switch (category.toLowerCase()) {
      case 'momentum': return <TrendingUp className="w-5 h-5 text-blue-400" />;
      case 'volume': return <BarChart3 className="w-5 h-5 text-purple-400" />;
      case 'market analysis': return <Brain className="w-5 h-5 text-green-400" />;
      default: return <Activity className="w-5 h-5 text-gray-400" />;
    }
  };

  const renderItemCard = (item: SavedItem) => (
    <StarBorder key={item.id} className="star-border-hover" intensity="low" speed="slow">
      <Card className="bg-gray-900/50 border-green-500/20 hover:border-green-500/40 transition-all duration-300 backdrop-blur-sm group h-full">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-2">
              {getCategoryIcon(item.category, item.type)}
              <Badge className={getStatusBadge(item.status)}>
                {getStatusIcon(item.status)}
                <span className="ml-1 capitalize">{item.status}</span>
              </Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="ghost"
                className={`p-1 ${item.isFavorite ? 'text-red-400 hover:text-red-300' : 'text-gray-400 hover:text-red-400'}`}
              >
                <Heart className={`w-4 h-4 ${item.isFavorite ? 'fill-current' : ''}`} />
              </Button>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-yellow-400 text-sm">{item.rating}</span>
              </div>
            </div>
          </div>
          
          <CardTitle className="text-lg text-white group-hover:text-green-400 transition-colors">
            {item.name}
          </CardTitle>
          <p className="text-sm text-gray-400">{item.category}</p>
        </CardHeader>
        
        <CardContent>
          <p className="text-gray-300 text-sm mb-4 leading-relaxed">{item.description}</p>
          
          {/* Performance Metrics */}
          {item.performance && (
            <div className="grid grid-cols-2 gap-3 mb-4">
              {item.performance.winRate && (
                <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                  <div className="text-lg font-bold text-green-400">{item.performance.winRate}%</div>
                  <div className="text-xs text-gray-400">Win Rate</div>
                </div>
              )}
              {item.performance.monthlyReturn && (
                <div className="bg-gray-800/50 rounded-lg p-2 text-center">
                  <div className="text-lg font-bold text-green-400">{item.performance.monthlyReturn}%</div>
                  <div className="text-xs text-gray-400">Monthly Return</div>
                </div>
              )}
              {item.performance.profit && (
                <div className="bg-gray-800/50 rounded-lg p-2 text-center col-span-2">
                  <div className="text-lg font-bold text-green-400">${item.performance.profit.toLocaleString()}</div>
                  <div className="text-xs text-gray-400">Total Profit</div>
                </div>
              )}
            </div>
          )}
          
          <div className="text-xs text-gray-500 mb-4">
            Added: {new Date(item.dateAdded).toLocaleDateString()}
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button size="sm" className="flex-1 bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30">
              <Eye className="w-3 h-3 mr-1" />
              View
            </Button>
            <Button size="sm" variant="outline" className="border-green-500/30 text-green-400 hover:bg-green-500/10">
              <Settings className="w-3 h-3" />
            </Button>
            <Button size="sm" variant="outline" className="border-green-500/30 text-green-400 hover:bg-green-500/10">
              <Download className="w-3 h-3" />
            </Button>
            <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </StarBorder>
  );

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <StarBorder intensity="medium" speed="medium" className="inline-block">
            <div className="bg-gradient-to-r from-green-900/40 to-green-800/30 border border-green-500/50 rounded-2xl p-8">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                My Vault
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Manage your personal collection of trading indicators and expert advisors
              </p>
            </div>
          </StarBorder>
        </div>

        {/* Filters and Search */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search your vault..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-900/50 border-green-500/20 text-white placeholder-gray-400"
                />
              </div>
              
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-48 bg-gray-900/50 border-green-500/20 text-white">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-green-500/20">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="momentum">Momentum</SelectItem>
                  <SelectItem value="volume">Volume</SelectItem>
                  <SelectItem value="market analysis">Market Analysis</SelectItem>
                  <SelectItem value="ai trading">AI Trading</SelectItem>
                  <SelectItem value="scalping">Scalping</SelectItem>
                  <SelectItem value="trend following">Trend Following</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32 bg-gray-900/50 border-green-500/20 text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-green-500/20">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black">
              <Plus className="w-4 h-4 mr-2" />
              Add New
            </Button>
          </div>
        </div>

        {/* Tabs for Indicators and Advisors */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-gray-900/50 border border-green-500/20">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
            >
              All Items ({filteredItems.length})
            </TabsTrigger>
            <TabsTrigger 
              value="indicators"
              className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
            >
              Indicators ({indicators.length})
            </TabsTrigger>
            <TabsTrigger 
              value="advisors"
              className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
            >
              Expert Advisors ({advisors.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {filteredItems.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(renderItemCard)}
              </div>
            ) : (
              <div className="text-center py-12">
                <Target className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl text-gray-400 mb-2">No items found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="indicators">
            {indicators.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {indicators.map(renderItemCard)}
              </div>
            ) : (
              <div className="text-center py-12">
                <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl text-gray-400 mb-2">No indicators found</h3>
                <p className="text-gray-500">Add some indicators to your vault</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="advisors">
            {advisors.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {advisors.map(renderItemCard)}
              </div>
            ) : (
              <div className="text-center py-12">
                <Bot className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl text-gray-400 mb-2">No expert advisors found</h3>
                <p className="text-gray-500">Deploy some trading bots to your vault</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Vault Statistics */}
        <StarBorder intensity="low" speed="slow" className="mt-16">
          <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Vault Performance Summary
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  {savedItems.filter(item => item.status === 'active').length}
                </div>
                <div className="text-gray-400 text-sm">Active Tools</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  ${savedItems.reduce((total, item) => total + (item.performance?.profit || 0), 0).toLocaleString()}
                </div>
                <div className="text-gray-400 text-sm">Total Profit</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  {savedItems.filter(item => item.isFavorite).length}
                </div>
                <div className="text-gray-400 text-sm">Favorites</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  {Math.round(savedItems.reduce((total, item) => total + item.rating, 0) / savedItems.length * 10) / 10}
                </div>
                <div className="text-gray-400 text-sm">Avg Rating</div>
              </div>
            </div>
          </div>
        </StarBorder>
      </div>
    </div>
  );
}