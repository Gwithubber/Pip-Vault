import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Check, Star, Shield, Rocket, CheckCircle, ExternalLink, Mail, Users, Crown, BarChart3, Brain, Zap, TrendingUp, X } from 'lucide-react';
import StarBorder from './StarBorder';

export default function SubscriptionPage() {
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const features = [
    { name: "500+ Technical Indicators", icon: <BarChart3 className="w-4 h-4" /> },
    { name: "200+ Expert Advisors", icon: <Brain className="w-4 h-4" /> },
    { name: "Real-time Market Data", icon: <TrendingUp className="w-4 h-4" /> },
    { name: "Advanced Analytics Dashboard", icon: <BarChart3 className="w-4 h-4" /> },
    { name: "24/7 Priority Support", icon: <Shield className="w-4 h-4" /> },
    { name: "Mobile App Access", icon: <Rocket className="w-4 h-4" /> },
    { name: "AI-Powered Indicators", icon: <Zap className="w-4 h-4" /> },
    { name: "Custom Trading Tools", icon: <Star className="w-4 h-4" /> },
    { name: "Full API Access", icon: <Crown className="w-4 h-4" /> },
    { name: "Backtesting Engine", icon: <TrendingUp className="w-4 h-4" /> },
    { name: "Risk Management Tools", icon: <Shield className="w-4 h-4" /> },
    { name: "Multi-Exchange Support", icon: <Users className="w-4 h-4" /> }
  ];

  const benefits = [
    {
      title: "Complete Library Access",
      description: "Every indicator and EA in our extensive collection",
      icon: <Star className="w-8 h-8" />
    },
    {
      title: "Unlimited Downloads",
      description: "No restrictions on what you can download and use",
      icon: <Rocket className="w-8 h-8" />
    },
    {
      title: "Regular Updates",
      description: "New indicators and EAs added monthly",
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      title: "Priority Support",
      description: "Direct access to our expert support team",
      icon: <Shield className="w-8 h-8" />
    }
  ];

  const faqs = [
    {
      question: "What's included in the subscription?",
      answer: "Everything! You get access to our complete library of 500+ indicators and 200+ expert advisors, plus all new releases."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! We offer a 7-day free trial so you can explore everything before committing."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Absolutely. Cancel your subscription anytime with no penalties or fees."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee if you're not satisfied with the service."
    },
    {
      question: "What platforms are supported?",
      answer: "Our tools work with MT4, MT5, TradingView, and other major trading platforms."
    },
    {
      question: "How often do you add new content?",
      answer: "We add new indicators and expert advisors every month, constantly expanding the library."
    }
  ];

  const handleSubscribe = () => {
    setIsSubscribing(true);
    setAlertMessage('Starting your 7-day free trial...');
    setShowAlert(true);
    
    // Simulate subscription process
    setTimeout(() => {
      setAlertMessage('Free trial activated! Welcome to Pip-Vault Pro!');
      setTimeout(() => {
        setShowAlert(false);
        setIsSubscribing(false);
      }, 2000);
    }, 2000);
  };

  const handleContactSales = () => {
    const subject = encodeURIComponent('Pip-Vault Subscription Inquiry');
    const body = encodeURIComponent(`Hi,

I'm interested in subscribing to Pip-Vault and have some questions:

- Bulk pricing for teams
- Custom indicators development
- Integration support
- Enterprise features

Please contact me to discuss further.

Thank you!`);
    
    window.open(`mailto:mosadaboss24@gmail.com?subject=${subject}&body=${body}`, '_blank');
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent('Hi! I would like to learn more about Pip-Vault subscription and get started with my free trial.');
    window.open(`https://wa.me/27738197688?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="container mx-auto">
        {/* Alert */}
        {showAlert && (
          <div className="fixed top-20 right-4 z-50 max-w-sm">
            <Alert className="bg-green-500/10 border-green-500/30 text-green-400">
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                {alertMessage}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Hero Section */}
        <div className="text-center mb-16">
          <StarBorder intensity="medium" speed="medium" className="inline-block mb-6">
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 px-6 py-2">
              <Star className="w-4 h-4 mr-2" />
              Simple Subscription Model
            </Badge>
          </StarBorder>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            One Price. Everything Included.
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8">
            Access our complete library of professional trading indicators and expert advisors. 
            No tiers, no limitations, just pure trading power.
          </p>

          {/* Pricing Card */}
          <StarBorder intensity="low" speed="medium" className="inline-block mb-12">
            <Card className="bg-gradient-to-br from-green-900/40 to-green-800/30 border-green-500/50 ring-2 ring-green-500/20 backdrop-blur-sm max-w-md mx-auto">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center bg-green-500/20 text-green-400">
                  <Crown className="w-8 h-8" />
                </div>
                <CardTitle className="text-3xl text-white">Pip-Vault Pro</CardTitle>
                <p className="text-gray-400">Complete trading arsenal</p>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-white">$49</span>
                  <span className="text-gray-400">/month</span>
                </div>
                <div className="text-green-400 text-sm mt-2">
                  ✓ 7-day free trial • Cancel anytime
                </div>
              </CardHeader>
              
              <CardContent>
                <Button 
                  className="w-full mb-6 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold py-3"
                  onClick={handleSubscribe}
                  disabled={isSubscribing}
                >
                  {isSubscribing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2" />
                      Setting up trial...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-4 h-4 mr-2" />
                      Start Free Trial
                    </>
                  )}
                </Button>
                
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300 flex items-center">
                        <span className="mr-2 text-green-400/70">{feature.icon}</span>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </StarBorder>
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Why Choose Pip-Vault Pro?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <StarBorder key={index} intensity="low" speed="slow" className="star-border-hover">
                <Card className="bg-gray-900/50 border-gray-700/50 hover:border-green-500/30 transition-all duration-300 hover:scale-105 h-full">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center bg-green-500/20 text-green-400">
                      {benefit.icon}
                    </div>
                    <CardTitle className="text-xl text-white">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed text-center">{benefit.description}</p>
                  </CardContent>
                </Card>
              </StarBorder>
            ))}
          </div>
        </div>

        {/* Comparison Section */}
        <div className="mb-20 bg-gradient-to-r from-gray-900/20 to-gray-800/20 border border-gray-700/30 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Why Not Complicated Pricing?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-red-400 mb-4">
                <X className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Other Platforms</h3>
              <ul className="text-gray-400 space-y-2 text-left">
                <li>• Multiple confusing tiers</li>
                <li>• Limited access per plan</li>
                <li>• Pay more for basic features</li>
                <li>• Hidden costs and fees</li>
                <li>• Complex upgrade paths</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-green-400 mb-4">
                <CheckCircle className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Pip-Vault Pro</h3>
              <ul className="text-gray-300 space-y-2 text-left">
                <li>• One simple price</li>
                <li>• Complete access to everything</li>
                <li>• All features included</li>
                <li>• No hidden costs</li>
                <li>• No upgrade confusion</li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <StarBorder key={index} intensity="low" speed="slow" className="star-border-hover">
                <Card className="bg-gray-900/50 border-gray-700/50 hover:border-green-500/20 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </StarBorder>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Ready to Transform Your Trading?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of successful traders who trust Pip-Vault for their complete trading toolkit. 
            Start your free trial today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8"
              onClick={handleSubscribe}
              disabled={isSubscribing}
            >
              <Star className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-green-500 text-green-400 hover:bg-green-500/10 px-8"
              onClick={handleWhatsAppContact}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Ask Questions
            </Button>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            Need help? <button onClick={handleContactSales} className="text-green-400 hover:text-green-300 underline">Contact us directly</button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">50K+</div>
              <div className="text-gray-400 text-sm">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">500+</div>
              <div className="text-gray-400 text-sm">Indicators</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">200+</div>
              <div className="text-gray-400 text-sm">Expert Advisors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">99%</div>
              <div className="text-gray-400 text-sm">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}