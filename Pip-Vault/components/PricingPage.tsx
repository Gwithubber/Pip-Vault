import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Check, X, Star, Crown, Zap, Shield, Rocket, CheckCircle, ExternalLink, Mail } from 'lucide-react';

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const plans = [
    {
      name: "Starter",
      price: 49,
      period: "month",
      description: "Perfect for beginner traders",
      popular: false,
      icon: <Zap className="w-6 h-6" />,
      features: [
        { name: "50 Technical Indicators", included: true },
        { name: "5 Expert Advisors", included: true },
        { name: "Real-time Data", included: true },
        { name: "Basic Analytics", included: true },
        { name: "Email Support", included: true },
        { name: "Mobile App Access", included: true },
        { name: "Advanced AI Indicators", included: false },
        { name: "Custom Expert Advisors", included: false },
        { name: "API Access", included: false },
        { name: "Priority Support", included: false },
        { name: "White-Label Solution", included: false }
      ]
    },
    {
      name: "Professional",
      price: 149,
      period: "month",
      description: "For serious traders and professionals",
      popular: true,
      icon: <Star className="w-6 h-6" />,
      features: [
        { name: "500+ Technical Indicators", included: true },
        { name: "25 Expert Advisors", included: true },
        { name: "Real-time Data", included: true },
        { name: "Advanced Analytics", included: true },
        { name: "24/7 Chat Support", included: true },
        { name: "Mobile App Access", included: true },
        { name: "Advanced AI Indicators", included: true },
        { name: "Custom Expert Advisors", included: true },
        { name: "API Access", included: true },
        { name: "Priority Support", included: true },
        { name: "White-Label Solution", included: false }
      ]
    },
    {
      name: "Enterprise",
      price: 499,
      period: "month",
      description: "For institutions and trading firms",
      popular: false,
      icon: <Crown className="w-6 h-6" />,
      features: [
        { name: "Unlimited Indicators", included: true },
        { name: "Unlimited Expert Advisors", included: true },
        { name: "Real-time Data", included: true },
        { name: "Enterprise Analytics", included: true },
        { name: "Dedicated Account Manager", included: true },
        { name: "Mobile App Access", included: true },
        { name: "Advanced AI Indicators", included: true },
        { name: "Custom Expert Advisors", included: true },
        { name: "Full API Access", included: true },
        { name: "Priority Support", included: true },
        { name: "White-Label Solution", included: true }
      ]
    }
  ];

  const addOns = [
    { name: "Additional Expert Advisor Slots", price: 29, unit: "per 5 slots" },
    { name: "Premium Market Data", price: 99, unit: "per month" },
    { name: "Custom Indicator Development", price: 499, unit: "per indicator" },
    { name: "Personal Trading Coach", price: 299, unit: "per month" },
    { name: "Advanced Backtesting Engine", price: 149, unit: "per month" },
    { name: "Multi-Exchange Integration", price: 199, unit: "per month" }
  ];

  const faqs = [
    {
      question: "Can I change my plan at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll pro-rate the billing."
    },
    {
      question: "Is there a free trial available?",
      answer: "Yes, all plans come with a 14-day free trial. No credit card required to start."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 30-day money-back guarantee if you're not satisfied with our service."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for enterprise customers."
    },
    {
      question: "Can I use my own broker?",
      answer: "Yes, Pip-Vault integrates with over 100 brokers worldwide. You can use any supported broker."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-grade 256-bit SSL encryption and never store your broker login credentials."
    }
  ];

  const handlePlanSelect = (planName: string) => {
    setSelectedPlan(planName);
    setAlertMessage(`Starting your 14-day free trial for ${planName} plan...`);
    setShowAlert(true);
    
    // Simulate trial setup
    setTimeout(() => {
      setShowAlert(false);
      setSelectedPlan(null);
    }, 3000);
  };

  const handleAddOnAdd = (addonName: string) => {
    setAlertMessage(`${addonName} has been added to your cart!`);
    setShowAlert(true);
    
    setTimeout(() => {
      setShowAlert(false);
    }, 2000);
  };

  const handleContactSales = () => {
    const subject = encodeURIComponent('Enterprise Plan Inquiry - Pip-Vault');
    const body = encodeURIComponent(`Hi,

I'm interested in learning more about your Enterprise plan and custom solutions.

Please contact me to discuss:
- Custom pricing options
- White-label solutions
- Dedicated support
- Integration requirements

Thank you!`);
    
    window.open(`mailto:mosadaboss24@gmail.com?subject=${subject}&body=${body}`, '_blank');
  };

  const handleScheduleDemo = () => {
    const message = encodeURIComponent('Hi! I would like to schedule a demo of Pip-Vault Enterprise features. Please let me know your availability.');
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

        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Select the perfect plan for your trading needs. All plans include a 14-day free trial 
            and 30-day money-back guarantee.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative backdrop-blur-sm transition-all duration-300 hover:scale-105 ${
              plan.popular 
                ? 'bg-gradient-to-br from-green-900/40 to-green-800/30 border-green-500/50 ring-2 ring-green-500/20' 
                : 'bg-gray-900/50 border-gray-700/50 hover:border-green-500/30'
            } ${selectedPlan === plan.name ? 'ring-2 ring-green-500/50' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-black px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                  plan.popular ? 'bg-green-500/20 text-green-400' : 'bg-gray-800/50 text-gray-400'
                }`}>
                  {plan.icon}
                </div>
                <CardTitle className="text-2xl text-white">{plan.name}</CardTitle>
                <p className="text-gray-400">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400">/{plan.period}</span>
                </div>
              </CardHeader>
              
              <CardContent>
                <Button 
                  className={`w-full mb-6 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black' 
                      : 'bg-gray-800 hover:bg-gray-700 text-white'
                  } ${selectedPlan === plan.name ? 'opacity-75' : ''}`}
                  onClick={() => handlePlanSelect(plan.name)}
                  disabled={selectedPlan === plan.name}
                >
                  {selectedPlan === plan.name ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Setting up trial...
                    </>
                  ) : plan.popular ? (
                    <>
                      <Rocket className="w-4 h-4 mr-2" />
                      Start Free Trial
                    </>
                  ) : (
                    'Start Free Trial'
                  )}
                </Button>
                
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0" />
                      )}
                      <span className={`${feature.included ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Premium Add-ons
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-green-500/30 transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-lg text-white">{addon.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-green-400">${addon.price}</span>
                      <span className="text-gray-400 text-sm block">{addon.unit}</span>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-green-500/30 text-green-400 hover:bg-green-500/10"
                      onClick={() => handleAddOnAdd(addon.name)}
                    >
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-gray-900/50 border-gray-700/50 hover:border-green-500/20 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg text-white">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Enterprise CTA */}
        <div className="text-center bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Need a Custom Solution?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Contact our enterprise team for custom pricing, white-label solutions, 
            and dedicated support for your trading organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold px-8"
              onClick={handleContactSales}
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Sales
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-green-500 text-green-400 hover:bg-green-500/10 px-8"
              onClick={handleScheduleDemo}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}