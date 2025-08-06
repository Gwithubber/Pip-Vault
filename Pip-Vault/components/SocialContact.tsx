import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import StarBorder from './StarBorder';
import { 
  Youtube, 
  Mail, 
  MessageCircle, 
  Bell, 
  Phone, 
  ExternalLink,
  CheckCircle,
  Heart,
  Users
} from 'lucide-react';

interface SocialContactProps {
  className?: string;
  variant?: 'full' | 'compact' | 'footer';
}

export default function SocialContact({ className = '', variant = 'full' }: SocialContactProps) {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const contactInfo = {
    email: 'mosadaboss24@gmail.com',
    whatsapp: '073 819 7688',
    youtube: 'https://youtube.com/@pippirates?si=FoaI-nSik3EDy_3b'
  };

  const handleSubscribe = async () => {
    if (!email) return;
    
    setIsLoading(true);
    // Simulate subscription process
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubscribed(true);
    setIsLoading(false);
    setEmail('');
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in Pip-Vault trading services.");
    const whatsappUrl = `https://wa.me/27${contactInfo.whatsapp.replace(/\s/g, '')}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleYouTubeClick = () => {
    window.open(contactInfo.youtube, '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${contactInfo.email}?subject=Pip-Vault Inquiry`;
  };

  if (variant === 'footer') {
    return (
      <div className={`space-y-6 ${className}`}>
        {/* Social Media Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Connect With Us</h4>
          <div className="flex space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleYouTubeClick}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 flex items-center"
            >
              <Youtube className="w-4 h-4 mr-2" />
              YouTube
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleWhatsAppClick}
              className="border-green-500/30 text-green-400 hover:bg-green-500/10 flex items-center"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleEmailClick}
              className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10 flex items-center"
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
          <div className="space-y-2 text-gray-400">
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-blue-400" />
              <a href={`mailto:${contactInfo.email}`} className="hover:text-blue-400 transition-colors">
                {contactInfo.email}
              </a>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-green-400" />
              <button onClick={handleWhatsAppClick} className="hover:text-green-400 transition-colors">
                {contactInfo.whatsapp}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center space-x-4 ${className}`}>
        <Button
          variant="outline"
          size="sm"
          onClick={handleYouTubeClick}
          className="border-red-500/30 text-red-400 hover:bg-red-500/10"
        >
          <Youtube className="w-4 h-4 mr-1" />
          Subscribe
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleWhatsAppClick}
          className="border-green-500/30 text-green-400 hover:bg-green-500/10"
        >
          <MessageCircle className="w-4 h-4 mr-1" />
          WhatsApp
        </Button>
      </div>
    );
  }

  return (
    <div className={`grid md:grid-cols-2 gap-8 ${className}`}>
      {/* YouTube Subscription */}
      <StarBorder intensity="medium" speed="medium">
        <Card className="bg-gradient-to-br from-red-900/20 to-red-800/10 border-red-500/30 hover:border-red-500/50 transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <Youtube className="w-6 h-6 mr-3 text-red-400" />
              Pip Pirates YouTube
            </CardTitle>
            <p className="text-gray-400">
              Get exclusive trading insights, tutorials, and market analysis
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1 text-red-400" />
                  <span>Join thousands of subscribers</span>
                </div>
              </div>
              
              <Button
                onClick={handleYouTubeClick}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold"
              >
                <Youtube className="w-5 h-5 mr-2" />
                Subscribe to Pip Pirates
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              
              <p className="text-xs text-gray-500 text-center">
                Free trading education • Market updates • Expert strategies
              </p>
            </div>
          </CardContent>
        </Card>
      </StarBorder>

      {/* Contact & WhatsApp */}
      <StarBorder intensity="medium" speed="medium">
        <Card className="bg-gradient-to-br from-green-900/20 to-green-800/10 border-green-500/30 hover:border-green-500/50 transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <MessageCircle className="w-6 h-6 mr-3 text-green-400" />
              Get In Touch
            </CardTitle>
            <p className="text-gray-400">
              Direct support and personalized trading consultation
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Email Newsletter Subscription */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-gray-300">Subscribe for updates</span>
                </div>
                {isSubscribed ? (
                  <div className="flex items-center space-x-2 bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-green-400">Thanks for subscribing!</span>
                  </div>
                ) : (
                  <div className="flex space-x-2">
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="bg-gray-800/50 border-green-500/20 text-white flex-1"
                    />
                    <Button
                      onClick={handleSubscribe}
                      disabled={isLoading || !email}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {isLoading ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Heart className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                )}
              </div>

              {/* Contact Buttons */}
              <div className="grid grid-cols-1 gap-3">
                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp: {contactInfo.whatsapp}
                </Button>
                
                <Button
                  onClick={handleEmailClick}
                  variant="outline"
                  className="w-full border-green-500/30 text-green-400 hover:bg-green-500/10"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  {contactInfo.email}
                </Button>
              </div>
              
              <p className="text-xs text-gray-500 text-center">
                Available 24/7 • Quick response • Professional support
              </p>
            </div>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );
}