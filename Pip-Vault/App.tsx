import React, { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { TrendingUp, Zap, Shield, BarChart3, Brain, Rocket, Users, Star, Archive, LogOut, User, ExternalLink } from 'lucide-react';
import pipPiratesLogo from 'figma:asset/d254e7022ff6ea9f04129b69a8ae2a1f862f54c1.png';

// Import page components
import FeaturesPage from './components/FeaturesPage';
import IndicatorsPage from './components/IndicatorsPage';
import ExpertAdvisorsPage from './components/ExpertAdvisorsPage';
import SubscriptionPage from './components/SubscriptionPage';
import MyVaultPage from './components/MyVaultPage';
import AdminDashboard from './components/AdminDashboard';
import UserAuth from './components/UserAuth';
import SocialContact from './components/SocialContact';
import StarBorder from './components/StarBorder';
import PolicyModal from './components/PolicyModals';
import IndicatorModal from './components/IndicatorModal';

// Import shared Supabase client
import { supabase, isAdmin } from './utils/supabase/client';

type Page = 'home' | 'features' | 'indicators' | 'advisors' | 'subscription' | 'vault' | 'admin-dashboard';
type PolicyType = 'privacy' | 'terms' | 'support' | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [showUserAuth, setShowUserAuth] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState<PolicyType>(null);
  const [showIndicatorModal, setShowIndicatorModal] = useState(false);
  const [selectedIndicator, setSelectedIndicator] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Advanced Indicators",
      description: "Professional-grade technical indicators with customizable parameters and real-time analysis.",
      action: () => handleNavigation('indicators')
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Expert Advisors",
      description: "AI-powered trading bots and automated strategies to maximize your trading potential.",
      action: () => handleNavigation('advisors')
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Ultra-low latency execution and real-time market data processing.",
      action: () => handleNavigation('features')
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Trading",
      description: "Bank-grade security protocols to protect your trading strategies and data.",
      action: () => setShowPolicyModal('privacy')
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Advanced Analytics",
      description: "Comprehensive performance analytics and backtesting capabilities.",
      action: () => handleNavigation('vault')
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Market Edge",
      description: "Stay ahead with cutting-edge algorithms and market intelligence.",
      action: () => handleNavigation('features')
    }
  ];

  const stats = [
    { 
      label: "Active Traders", 
      value: "50K+",
      action: () => setShowUserAuth(true)
    },
    { 
      label: "Indicators", 
      value: "500+",
      action: () => handleNavigation('indicators')
    },
    { 
      label: "Expert Advisors", 
      value: "200+",
      action: () => handleNavigation('advisors')
    },
    { 
      label: "Success Rate", 
      value: "94%",
      action: () => handleNavigation('features')
    }
  ];

  const indicatorSamples = [
    {
      name: "RSI Divergence Pro",
      description: "Advanced RSI indicator with divergence detection and signal alerts",
      category: "Oscillator",
      rating: 5,
      downloads: 15420,
      version: "2.1"
    },
    {
      name: "Volume Profile Elite",
      description: "Professional volume analysis with market profile visualization",
      category: "Volume",
      rating: 4,
      downloads: 8932,
      version: "1.8"
    },
    {
      name: "Smart Money Index",
      description: "Track institutional money flow and smart money movements",
      category: "Flow",
      rating: 5,
      downloads: 12356,
      version: "3.0"
    },
    {
      name: "Fibonacci Quantum",
      description: "Advanced Fibonacci analysis with automatic level detection",
      category: "Support/Resistance",
      rating: 4,
      downloads: 9876,
      version: "2.5"
    },
    {
      name: "Support/Resistance AI",
      description: "AI-powered support and resistance level identification",
      category: "Support/Resistance",
      rating: 5,
      downloads: 18745,
      version: "1.2"
    },
    {
      name: "Trend Following Master",
      description: "Comprehensive trend analysis with multiple confirmation signals",
      category: "Trend",
      rating: 4,
      downloads: 11234,
      version: "2.7"
    },
    {
      name: "Breakout Hunter",
      description: "Identify and trade breakout patterns with high accuracy",
      category: "Pattern",
      rating: 5,
      downloads: 7653,
      version: "1.9"
    },
    {
      name: "Momentum Tracker Pro",
      description: "Advanced momentum analysis with divergence signals",
      category: "Momentum",
      rating: 4,
      downloads: 13567,
      version: "2.3"
    }
  ];

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);
          const adminStatus = isAdmin(session.user);
          setIsAdminUser(adminStatus);
          
          // If admin user, go to admin dashboard
          if (adminStatus) {
            setCurrentPage('admin-dashboard');
          }
        }
      } catch (error) {
        console.error('Session check error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          setUser(session.user);
          const adminStatus = isAdmin(session.user);
          setIsAdminUser(adminStatus);
          
          // If admin user, go to admin dashboard
          if (adminStatus) {
            setCurrentPage('admin-dashboard');
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setIsAdminUser(false);
          setCurrentPage('home');
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleNavigation = (page: Page) => {
    // Protect certain pages for authenticated users only
    if ((page === 'vault' || page === 'indicators' || page === 'advisors') && !user) {
      setShowUserAuth(true);
      return;
    }
    
    setCurrentPage(page);
  };

  const handleIndicatorClick = (indicator: any) => {
    setSelectedIndicator(indicator);
    setShowIndicatorModal(true);
  };

  const handleSubscribeClick = () => {
    if (user) {
      handleNavigation('subscription');
    } else {
      setShowUserAuth(true);
    }
  };

  const handleStartTradingClick = () => {
    if (user) {
      handleNavigation('vault');
    } else {
      setShowUserAuth(true);
    }
  };

  const handleFeatureCardClick = (feature: any) => {
    if (feature.action) {
      feature.action();
    }
  };

  const handleStatClick = (stat: any) => {
    if (stat.action) {
      stat.action();
    }
  };

  const handleUserAuth = (authUser: any) => {
    setUser(authUser);
    const adminStatus = isAdmin(authUser);
    setIsAdminUser(adminStatus);
    setShowUserAuth(false);
    
    // If admin user, go to admin dashboard
    if (adminStatus) {
      setCurrentPage('admin-dashboard');
    }
  };

  const handleUserLogout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setIsAdminUser(false);
      setCurrentPage('home');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'features':
        return <FeaturesPage />;
      case 'indicators':
        return user ? <IndicatorsPage /> : <FeaturesPage />;
      case 'advisors':
        return user ? <ExpertAdvisorsPage /> : <FeaturesPage />;
      case 'subscription':
        return <SubscriptionPage />;
      case 'vault':
        return user ? <MyVaultPage /> : <FeaturesPage />;
      case 'admin-dashboard':
        return isAdminUser ? <AdminDashboard /> : renderHomePage();
      default:
        return renderHomePage();
    }
  };

  const renderHomePage = () => (
    <>
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <StarBorder intensity="medium" speed="medium" className="inline-block mb-6">
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-6 py-2 cursor-pointer hover:bg-green-500/30 transition-colors"
                     onClick={() => handleNavigation('features')}>
                <Star className="w-4 h-4 mr-2" />
                #1 Trading Platform 2024
              </Badge>
            </StarBorder>
            
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              The Future of
              <span className="block bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                Trading Technology
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Unlock the power of advanced trading indicators and AI-driven expert advisors. 
              Join thousands of successful traders with full access to our complete library.
            </p>
            
            <StarBorder intensity="low" speed="fast" className="inline-block mb-12">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user ? (
                  <>
                    <Button 
                      size="lg" 
                      onClick={() => handleNavigation('vault')}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8 py-4"
                    >
                      <Archive className="w-5 h-5 mr-2" />
                      Access My Vault
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      onClick={() => handleNavigation('indicators')}
                      className="border-green-500 text-green-400 hover:bg-green-500/10 px-8 py-4"
                    >
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Browse Indicators
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      size="lg" 
                      onClick={handleStartTradingClick}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8 py-4"
                    >
                      <Rocket className="w-5 h-5 mr-2" />
                      Start Trading Now
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      onClick={() => handleNavigation('features')}
                      className="border-green-500 text-green-400 hover:bg-green-500/10 px-8 py-4"
                    >
                      <BarChart3 className="w-5 h-5 mr-2" />
                      View Features
                    </Button>
                  </>
                )}
              </div>
            </StarBorder>

            {/* Stats - Now clickable */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <StarBorder key={index} intensity="low" speed="slow" className="star-border-hover">
                  <div 
                    className="text-center bg-gray-900/30 backdrop-blur-sm rounded-lg p-4 cursor-pointer hover:bg-gray-800/50 transition-all duration-300 transform hover:scale-105"
                    onClick={() => handleStatClick(stat)}
                  >
                    <div className="text-3xl font-bold text-green-400 mb-1">{stat.value}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </StarBorder>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Glowing orbs with star effects */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-green-400/15 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 right-20 w-2 h-2 bg-green-400 rounded-full star-glow" />
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-green-300 rounded-full star-glow animate-twinkle" />
      </section>

      {/* Features Section - Now clickable */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Cutting-Edge Features
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Everything you need to dominate the markets with advanced technology and AI-powered insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <StarBorder key={index} intensity="low" speed="medium" className="star-border-hover">
                <Card 
                  className="bg-gray-900/50 border-green-500/20 hover:border-green-500/40 transition-all duration-300 backdrop-blur-sm group hover:bg-gray-800/50 h-full cursor-pointer"
                  onClick={() => handleFeatureCardClick(feature)}
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <div className="text-green-400">
                        {feature.icon}
                      </div>
                    </div>
                    <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                    <div className="mt-4 flex items-center text-green-400 text-sm group-hover:text-green-300">
                      <span>Learn more</span>
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </StarBorder>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Subscription CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-900/20 to-green-800/20 border-y border-green-500/20">
        <div className="container mx-auto text-center">
          <StarBorder intensity="medium" speed="medium" className="inline-block">
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl p-12">
              <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Simple. Powerful. Complete Access.
              </h3>
              <p className="text-gray-400 mb-8 max-w-3xl mx-auto text-lg leading-relaxed">
                One subscription gives you access to our entire library of 500+ indicators and 200+ expert advisors. 
                No tiers, no limitations, just complete trading power.
              </p>
              
              <div className="mb-8 flex justify-center">
                <div className="bg-gray-800/50 rounded-lg p-6 max-w-sm">
                  <div className="text-3xl font-bold text-green-400 mb-2">$49/month</div>
                  <div className="text-gray-400 text-sm">Full access to everything</div>
                  <div className="text-green-400 text-xs mt-1">✓ 7-day free trial</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user ? (
                  <>
                    <Button 
                      size="lg" 
                      onClick={() => handleNavigation('subscription')}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8 py-4"
                    >
                      <Star className="w-5 h-5 mr-2" />
                      Subscribe Now
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      onClick={() => handleNavigation('vault')}
                      className="border-green-500 text-green-400 hover:bg-green-500/10 px-8 py-4"
                    >
                      <Archive className="w-5 h-5 mr-2" />
                      My Vault
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      size="lg" 
                      onClick={() => setShowUserAuth(true)}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8 py-4"
                    >
                      <Users className="w-5 h-5 mr-2" />
                      Start Free Trial
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      onClick={() => setShowUserAuth(true)}
                      className="border-green-500 text-green-400 hover:bg-green-500/10 px-8 py-4"
                    >
                      Create Account
                    </Button>
                  </>
                )}
              </div>
            </div>
          </StarBorder>
        </div>
      </section>

      {/* Social Media & Contact Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Connect With Pip Pirates
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Join our community and get exclusive trading insights, support, and updates.
            </p>
          </div>

          <SocialContact />
        </div>
      </section>

      {/* Trading Indicators Showcase - Now clickable */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Professional Indicators & EAs
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Access our comprehensive library of battle-tested trading tools with one simple subscription.
            </p>
            {!user && (
              <Button 
                onClick={() => setShowUserAuth(true)}
                className="mt-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black"
              >
                Subscribe for Full Access
              </Button>
            )}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {indicatorSamples.map((indicator, index) => (
              <StarBorder key={index} intensity="low" speed="slow" className="star-border-hover">
                <div 
                  className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-green-500/20 rounded-lg p-6 text-center hover:border-green-500/40 transition-all duration-300 backdrop-blur-sm cursor-pointer transform hover:scale-105"
                  onClick={() => handleIndicatorClick(indicator)}
                >
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-6 h-6 text-green-400" />
                  </div>
                  <h4 className="text-white font-semibold mb-2">{indicator.name}</h4>
                  <p className="text-gray-400 text-sm mb-3">{indicator.category}</p>
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3 h-3 ${i < indicator.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                      />
                    ))}
                  </div>
                  {!user && (
                    <Badge className="mt-2 bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs">
                      Subscription Required
                    </Badge>
                  )}
                </div>
              </StarBorder>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading Pip-Vault...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 grid-animation" style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-green-500/20 bg-black/90 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo section */}
            <div className="flex items-center space-x-4 cursor-pointer" onClick={() => handleNavigation('home')}>
              <img src={pipPiratesLogo} alt="Pip-Vault Logo" className="h-12 w-12 object-contain" />
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                  PIP-VAULT
                </h1>
                <span className="text-xs text-green-400/70">Trading Excellence</span>
              </div>
            </div>
            
            {/* Navigation - Only show if not admin */}
            {!isAdminUser && (
              <nav className="hidden md:flex items-center space-x-8">
                <button 
                  onClick={() => handleNavigation('features')}
                  className={`transition-colors hover:text-green-400 relative ${
                    currentPage === 'features' ? 'text-green-400' : 'text-gray-300'
                  }`}
                >
                  Features
                </button>
                <button 
                  onClick={() => handleNavigation('indicators')}
                  className={`transition-colors hover:text-green-400 relative flex items-center ${
                    currentPage === 'indicators' ? 'text-green-400' : 'text-gray-300'
                  }`}
                >
                  Indicators
                  {!user && <span className="ml-1 text-xs text-orange-400">*</span>}
                </button>
                <button 
                  onClick={() => handleNavigation('advisors')}
                  className={`transition-colors hover:text-green-400 relative flex items-center ${
                    currentPage === 'advisors' ? 'text-green-400' : 'text-gray-300'
                  }`}
                >
                  Expert Advisors
                  {!user && <span className="ml-1 text-xs text-orange-400">*</span>}
                </button>
                {user && (
                  <button 
                    onClick={() => handleNavigation('vault')}
                    className={`transition-colors hover:text-green-400 flex items-center relative ${
                      currentPage === 'vault' ? 'text-green-400' : 'text-gray-300'
                    }`}
                  >
                    <Archive className="w-4 h-4 mr-1" />
                    My Vault
                  </button>
                )}
              </nav>
            )}

            {/* Action buttons - Only show if not admin */}
            {!isAdminUser && (
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <div className="flex items-center space-x-2 text-green-400">
                      <User className="w-4 h-4" />
                      <span className="text-sm">
                        {user.user_metadata?.full_name || user.email?.split('@')[0]}
                      </span>
                    </div>
                    <Button 
                      onClick={handleSubscribeClick}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-6"
                    >
                      Subscribe
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={handleUserLogout}
                      className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                    >
                      <LogOut className="w-4 h-4 mr-1" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="ghost" 
                      onClick={() => setShowUserAuth(true)}
                      className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                    >
                      Sign In
                    </Button>
                    <Button 
                      onClick={() => setShowUserAuth(true)}
                      className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-6"
                    >
                      Subscribe
                    </Button>
                  </>
                )}
              </div>
            )}

            {/* Admin logout - Only show when admin */}
            {isAdminUser && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-orange-400">
                  <User className="w-4 h-4" />
                  <span className="text-sm">Admin Panel</span>
                </div>
                <Button 
                  variant="ghost" 
                  onClick={handleUserLogout}
                  className="text-orange-400 hover:text-orange-300 hover:bg-orange-500/10"
                >
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Modals */}
      {showUserAuth && (
        <UserAuth 
          onSuccess={handleUserAuth} 
          onClose={() => setShowUserAuth(false)} 
        />
      )}

      {showPolicyModal && (
        <PolicyModal 
          type={showPolicyModal}
          onClose={() => setShowPolicyModal(null)} 
        />
      )}

      {showIndicatorModal && selectedIndicator && (
        <IndicatorModal
          indicator={selectedIndicator}
          onClose={() => {
            setShowIndicatorModal(false);
            setSelectedIndicator(null);
          }}
          onDownload={() => {
            console.log('Downloading:', selectedIndicator.name);
            // Download logic would be implemented here
          }}
          isLoggedIn={!!user}
        />
      )}

      {/* Page Content */}
      {renderPage()}

      {/* Footer - Only show if not admin */}
      {currentPage === 'home' && !isAdminUser && (
        <footer className="py-12 px-4 bg-black border-t border-green-500/20">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Company Info */}
              <div className="flex flex-col items-start">
                <div className="flex items-center space-x-4 mb-4">
                  <img src={pipPiratesLogo} alt="Pip-Vault Logo" className="h-8 w-8 object-contain" />
                  <div>
                    <div className="text-lg font-semibold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                      PIP-VAULT
                    </div>
                    <div className="text-xs text-gray-500">Trading Excellence</div>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  The most advanced trading platform for indicators and expert advisors. 
                  One subscription, complete access to everything.
                </p>
              </div>

              {/* Social Media & Contact */}
              <div className="md:col-span-2">
                <SocialContact variant="footer" />
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 text-gray-400 mb-4 md:mb-0">
                <button 
                  onClick={() => setShowPolicyModal('privacy')}
                  className="hover:text-green-400 transition-colors"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => setShowPolicyModal('terms')}
                  className="hover:text-green-400 transition-colors"
                >
                  Terms of Service
                </button>
                <button 
                  onClick={() => setShowPolicyModal('support')}
                  className="hover:text-green-400 transition-colors"
                >
                  Support
                </button>
              </div>
              <span className="text-gray-600">© 2024 Pip-Vault. All rights reserved.</span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}