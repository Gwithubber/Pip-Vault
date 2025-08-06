import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import StarBorder from './StarBorder';
import { 
  Upload, 
  File, 
  BarChart3, 
  Bot, 
  Plus, 
  Trash2, 
  Edit3, 
  Download, 
  Eye,
  Shield,
  Users,
  TrendingUp,
  Database,
  Settings,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react';

interface UploadedItem {
  id: string;
  name: string;
  type: 'indicator' | 'advisor';
  category: string;
  version: string;
  size: string;
  uploadDate: string;
  status: 'active' | 'pending' | 'disabled';
  downloads: number;
  rating: number;
  description: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [uploadForm, setUploadForm] = useState({
    name: '',
    type: 'indicator' as 'indicator' | 'advisor',
    category: '',
    version: '1.0.0',
    description: '',
    file: null as File | null
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const [uploadedItems] = useState<UploadedItem[]>([
    {
      id: '1',
      name: 'RSI Divergence Pro',
      type: 'indicator',
      category: 'Momentum',
      version: '2.1.0',
      size: '245 KB',
      uploadDate: '2024-01-15',
      status: 'active',
      downloads: 1250,
      rating: 4.9,
      description: 'Advanced RSI indicator with divergence detection'
    },
    {
      id: '2',
      name: 'Alpha Genesis AI',
      type: 'advisor',
      category: 'AI Trading',
      version: '1.3.2',
      size: '1.2 MB',
      uploadDate: '2024-01-10',
      status: 'active',
      downloads: 850,
      rating: 4.8,
      description: 'Deep learning trading bot with neural networks'
    },
    {
      id: '3',
      name: 'Volume Profile Elite',
      type: 'indicator',
      category: 'Volume',
      version: '1.8.0',
      size: '320 KB',
      uploadDate: '2024-01-08',
      status: 'pending',
      downloads: 0,
      rating: 0,
      description: 'Professional volume profile analysis tool'
    }
  ]);

  const stats = [
    { label: 'Total Items', value: uploadedItems.length, icon: Database, color: 'text-blue-400' },
    { label: 'Active Items', value: uploadedItems.filter(item => item.status === 'active').length, icon: CheckCircle, color: 'text-green-400' },
    { label: 'Total Downloads', value: uploadedItems.reduce((sum, item) => sum + item.downloads, 0).toLocaleString(), icon: Download, color: 'text-purple-400' },
    { label: 'Pending Review', value: uploadedItems.filter(item => item.status === 'pending').length, icon: AlertCircle, color: 'text-yellow-400' }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, file }));
    }
  };

  const handleSubmitUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsUploading(false);
    setUploadSuccess(true);
    
    // Reset form
    setUploadForm({
      name: '',
      type: 'indicator',
      category: '',
      version: '1.0.0',
      description: '',
      file: null
    });

    // Hide success message after 3 seconds
    setTimeout(() => setUploadSuccess(false), 3000);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-500/20 text-green-400 border-green-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      disabled: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return styles[status as keyof typeof styles] || styles.active;
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StarBorder key={index} intensity="low" speed="slow">
            <Card className="bg-gray-900/50 border-green-500/20 hover:border-green-500/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          </StarBorder>
        ))}
      </div>

      {/* Recent Activity */}
      <StarBorder intensity="medium" speed="medium">
        <Card className="bg-gray-900/50 border-green-500/20">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uploadedItems.slice(0, 5).map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                  <div className="flex items-center space-x-4">
                    {item.type === 'indicator' ? (
                      <BarChart3 className="w-5 h-5 text-blue-400" />
                    ) : (
                      <Bot className="w-5 h-5 text-green-400" />
                    )}
                    <div>
                      <h4 className="text-white font-semibold">{item.name}</h4>
                      <p className="text-gray-400 text-sm">v{item.version} • {item.downloads} downloads</p>
                    </div>
                  </div>
                  <Badge className={getStatusBadge(item.status)}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );

  const renderUpload = () => (
    <div className="max-w-2xl mx-auto">
      <StarBorder intensity="medium" speed="medium">
        <Card className="bg-gray-900/50 border-green-500/20">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center">
              <Upload className="w-6 h-6 mr-2 text-green-400" />
              Upload New Item
            </CardTitle>
            <p className="text-gray-400">
              Upload trading indicators and expert advisors to the Pip-Vault library
            </p>
          </CardHeader>
          <CardContent>
            {uploadSuccess && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                <span className="text-green-400">Item uploaded successfully!</span>
              </div>
            )}
            
            <form onSubmit={handleSubmitUpload} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-300">Name</Label>
                  <Input
                    id="name"
                    value={uploadForm.name}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-gray-800/50 border-green-500/20 text-white"
                    placeholder="Enter item name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type" className="text-gray-300">Type</Label>
                  <Select 
                    value={uploadForm.type} 
                    onValueChange={(value: 'indicator' | 'advisor') => 
                      setUploadForm(prev => ({ ...prev, type: value }))
                    }
                  >
                    <SelectTrigger className="bg-gray-800/50 border-green-500/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-green-500/20">
                      <SelectItem value="indicator">Indicator</SelectItem>
                      <SelectItem value="advisor">Expert Advisor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-gray-300">Category</Label>
                  <Select 
                    value={uploadForm.category} 
                    onValueChange={(value) => setUploadForm(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger className="bg-gray-800/50 border-green-500/20 text-white">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-green-500/20">
                      {uploadForm.type === 'indicator' ? (
                        <>
                          <SelectItem value="momentum">Momentum</SelectItem>
                          <SelectItem value="trend">Trend</SelectItem>
                          <SelectItem value="volume">Volume</SelectItem>
                          <SelectItem value="volatility">Volatility</SelectItem>
                          <SelectItem value="support-resistance">Support/Resistance</SelectItem>
                        </>
                      ) : (
                        <>
                          <SelectItem value="scalping">Scalping</SelectItem>
                          <SelectItem value="trend-following">Trend Following</SelectItem>
                          <SelectItem value="grid-trading">Grid Trading</SelectItem>
                          <SelectItem value="news-trading">News Trading</SelectItem>
                          <SelectItem value="ai-trading">AI Trading</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="version" className="text-gray-300">Version</Label>
                  <Input
                    id="version"
                    value={uploadForm.version}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, version: e.target.value }))}
                    className="bg-gray-800/50 border-green-500/20 text-white"
                    placeholder="1.0.0"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-gray-300">Description</Label>
                <Textarea
                  id="description"
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                  className="bg-gray-800/50 border-green-500/20 text-white h-24 resize-none"
                  placeholder="Describe the functionality and features..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="file" className="text-gray-300">File Upload</Label>
                <div className="border-2 border-dashed border-green-500/20 rounded-lg p-8 text-center hover:border-green-500/40 transition-colors">
                  <input
                    id="file"
                    type="file"
                    accept=".mq4,.mq5,.ex4,.ex5,.dll"
                    onChange={handleFileUpload}
                    className="hidden"
                    required
                  />
                  <label htmlFor="file" className="cursor-pointer">
                    <File className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    {uploadForm.file ? (
                      <div>
                        <p className="text-green-400 font-semibold">{uploadForm.file.name}</p>
                        <p className="text-gray-400 text-sm">{(uploadForm.file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-gray-300 mb-2">Click to upload file</p>
                        <p className="text-gray-500 text-sm">Supports .mq4, .mq5, .ex4, .ex5, .dll</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isUploading || !uploadForm.name || !uploadForm.category || !uploadForm.file}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold py-3"
              >
                {isUploading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    <span>Uploading...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Upload className="w-4 h-4" />
                    <span>Upload Item</span>
                  </div>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );

  const renderManage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Manage Items</h2>
        <div className="flex space-x-2">
          <Button variant="outline" className="border-green-500/30 text-green-400">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {uploadedItems.map(item => (
          <StarBorder key={item.id} intensity="low" speed="slow">
            <Card className="bg-gray-900/50 border-green-500/20 hover:border-green-500/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    {item.type === 'indicator' ? (
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-6 h-6 text-blue-400" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <Bot className="w-6 h-6 text-green-400" />
                      </div>
                    )}
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                      <p className="text-gray-400">{item.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span>v{item.version}</span>
                        <span>{item.size}</span>
                        <span>{item.downloads} downloads</span>
                        <span>★ {item.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusBadge(item.status)}>
                      {item.status}
                    </Badge>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-gray-400 hover:text-red-400">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </StarBorder>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <StarBorder intensity="high" speed="medium" className="inline-block">
            <div className="bg-gradient-to-r from-orange-900/40 to-orange-800/30 border border-orange-500/50 rounded-2xl p-8">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed flex items-center justify-center">
                <Shield className="w-5 h-5 mr-2 text-orange-400" />
                Manage indicators, expert advisors, and platform content
              </p>
            </div>
          </StarBorder>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-gray-900/50 border border-orange-500/20">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400"
            >
              <Database className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="upload"
              className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </TabsTrigger>
            <TabsTrigger 
              value="manage"
              className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400"
            >
              <Settings className="w-4 h-4 mr-2" />
              Manage
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {renderOverview()}
          </TabsContent>

          <TabsContent value="upload">
            {renderUpload()}
          </TabsContent>

          <TabsContent value="manage">
            {renderManage()}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}