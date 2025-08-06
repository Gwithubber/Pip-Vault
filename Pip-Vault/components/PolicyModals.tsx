import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { X, Shield, FileText, HelpCircle } from 'lucide-react';
import StarBorder from './StarBorder';

interface PolicyModalProps {
  type: 'privacy' | 'terms' | 'support';
  onClose: () => void;
}

export default function PolicyModal({ type, onClose }: PolicyModalProps) {
  const getModalContent = () => {
    switch (type) {
      case 'privacy':
        return {
          icon: <Shield className="w-6 h-6" />,
          title: 'Privacy Policy',
          content: (
            <div className="space-y-6 text-gray-300">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Information We Collect</h3>
                <p className="leading-relaxed">
                  We collect information you provide directly to us, such as when you create an account, 
                  subscribe to our newsletter, or contact us for support. This includes your name, email address, 
                  and trading preferences.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">How We Use Your Information</h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li>To provide and maintain our trading platform services</li>
                  <li>To send you technical notices and support messages</li>
                  <li>To communicate with you about products and services</li>
                  <li>To improve our platform and develop new features</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Data Security</h3>
                <p className="leading-relaxed">
                  We implement industry-standard security measures including 256-bit SSL encryption, 
                  two-factor authentication, and regular security audits to protect your data.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Trading Data</h3>
                <p className="leading-relaxed">
                  We never store your broker login credentials. All trading data is encrypted and 
                  processed securely. You maintain full control over your trading accounts.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
                <p className="leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at 
                  <span className="text-green-400"> privacy@pipvault.com</span> or through our support channel.
                </p>
              </div>
            </div>
          )
        };

      case 'terms':
        return {
          icon: <FileText className="w-6 h-6" />,
          title: 'Terms of Service',
          content: (
            <div className="space-y-6 text-gray-300">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Acceptance of Terms</h3>
                <p className="leading-relaxed">
                  By accessing and using Pip-Vault, you accept and agree to be bound by the terms 
                  and provision of this agreement. These terms apply to all visitors, users, and 
                  others who access or use the service.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Service Description</h3>
                <p className="leading-relaxed">
                  Pip-Vault provides trading indicators, expert advisors, and analytical tools for 
                  financial markets. Our services are designed to assist in trading decisions but 
                  do not constitute financial advice.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Risk Disclaimer</h3>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                  <p className="text-orange-300 font-semibold mb-2">⚠️ Important Risk Warning</p>
                  <p className="text-sm leading-relaxed">
                    Trading in financial markets involves substantial risk of loss. Past performance 
                    does not guarantee future results. You should carefully consider your investment 
                    objectives and risk tolerance before using our services.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Subscription and Billing</h3>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Subscriptions are billed monthly or annually in advance</li>
                  <li>14-day free trial available for new users</li>
                  <li>30-day money-back guarantee on all plans</li>
                  <li>You can cancel your subscription at any time</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Prohibited Activities</h3>
                <p className="leading-relaxed">
                  You may not use our service for any illegal activities, attempt to reverse engineer 
                  our algorithms, or share your account credentials with others.
                </p>
              </div>
            </div>
          )
        };

      case 'support':
        return {
          icon: <HelpCircle className="w-6 h-6" />,
          title: 'Support Center',
          content: (
            <div className="space-y-6 text-gray-300">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Get Help</h3>
                <p className="leading-relaxed mb-4">
                  Our support team is here to help you succeed with Pip-Vault. Choose the best way to reach us:
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <h4 className="text-green-400 font-semibold mb-2">📧 Email Support</h4>
                  <p className="text-sm text-gray-400 mb-2">support@pipvault.com</p>
                  <p className="text-sm">Response time: 2-4 hours</p>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4">
                  <h4 className="text-green-400 font-semibold mb-2">💬 Live Chat</h4>
                  <p className="text-sm text-gray-400 mb-2">Available 24/7</p>
                  <p className="text-sm">Instant response</p>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4">
                  <h4 className="text-green-400 font-semibold mb-2">📱 WhatsApp</h4>
                  <p className="text-sm text-gray-400 mb-2">+27 73 819 7688</p>
                  <p className="text-sm">Quick assistance</p>
                </div>

                <div className="bg-gray-800/50 rounded-lg p-4">
                  <h4 className="text-green-400 font-semibold mb-2">📺 Video Tutorials</h4>
                  <p className="text-sm text-gray-400 mb-2">YouTube Channel</p>
                  <p className="text-sm">Step-by-step guides</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Common Issues</h3>
                <div className="space-y-3">
                  <div className="border-l-2 border-green-500/30 pl-4">
                    <h4 className="text-white font-medium">Platform Setup</h4>
                    <p className="text-sm text-gray-400">Need help getting started? Check our quick setup guide.</p>
                  </div>
                  <div className="border-l-2 border-green-500/30 pl-4">
                    <h4 className="text-white font-medium">Indicator Installation</h4>
                    <p className="text-sm text-gray-400">Step-by-step instructions for MT4/MT5 installation.</p>
                  </div>
                  <div className="border-l-2 border-green-500/30 pl-4">
                    <h4 className="text-white font-medium">Account & Billing</h4>
                    <p className="text-sm text-gray-400">Manage your subscription and payment methods.</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <h4 className="text-green-400 font-semibold mb-2">🚀 Priority Support</h4>
                <p className="text-sm">
                  Upgrade to Professional or Enterprise plans for priority support with dedicated 
                  account managers and faster response times.
                </p>
              </div>
            </div>
          )
        };

      default:
        return { icon: null, title: '', content: null };
    }
  };

  const { icon, title, content } = getModalContent();

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <StarBorder intensity="medium" speed="medium" className="w-full max-w-4xl max-h-[80vh]">
        <Card className="bg-gray-900/90 border-green-500/30 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400">
                {icon}
              </div>
              <CardTitle className="text-2xl text-white">{title}</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="max-h-[60vh] overflow-y-auto">
            {content}
            
            <div className="mt-8 pt-6 border-t border-gray-700">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  Last updated: January 2024
                </p>
                <Button 
                  onClick={onClose}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Got it
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );
}