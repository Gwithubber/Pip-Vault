import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import StarBorder from './StarBorder';
import { Shield, Eye, EyeOff, Lock, User, X, AlertTriangle, CheckCircle } from 'lucide-react';

// Import shared Supabase client and constants
import { supabase, ADMIN_EMAIL } from '../utils/supabase/client';

interface AdminLoginProps {
  onLogin: (success: boolean, user?: any) => void;
  onClose?: () => void;
}

export default function AdminLogin({ onLogin, onClose }: AdminLoginProps) {
  const [credentials, setCredentials] = useState({
    email: ADMIN_EMAIL, // Pre-fill with admin email
    password: '20080827@Mosa' // Pre-fill for easier testing
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Your admin credentials
  const ADMIN_PASSWORD = '20080827@Mosa';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    console.log('🔐 Admin Login Attempt:', {
      email: credentials.email,
      expectedEmail: ADMIN_EMAIL,
      isCorrectEmail: credentials.email === ADMIN_EMAIL,
      passwordLength: credentials.password.length
    });

    try {
      // First verify the credentials match your admin credentials
      if (credentials.email !== ADMIN_EMAIL || credentials.password !== ADMIN_PASSWORD) {
        console.error('❌ Credential mismatch:', {
          emailMatch: credentials.email === ADMIN_EMAIL,
          passwordMatch: credentials.password === ADMIN_PASSWORD
        });
        throw new Error('Invalid admin credentials. Please check your email and password.');
      }

      console.log('✅ Credentials verified, attempting Supabase login...');
      setSuccess('Verifying credentials...');

      // Try to sign in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      console.log('🔑 Supabase login result:', { data: data?.user?.email, error: error?.message });

      if (error) {
        console.log('⚠️ Login error, checking if account needs to be created:', error.message);
        
        // If user doesn't exist in Supabase, create the admin account
        if (error.message.includes('Invalid login credentials') || error.message.includes('Invalid email or password')) {
          console.log('🚀 Creating admin account...');
          setSuccess('Creating admin account...');
          
          // Create admin account using the server endpoint
          try {
            const response = await fetch('/api/auth/create-admin', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            });

            if (!response.ok) {
              // Fallback to direct Supabase signup
              console.log('📝 Server endpoint not available, using direct signup...');
              const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
                email: credentials.email,
                password: credentials.password,
                options: {
                  data: {
                    full_name: 'Pip-Vault Admin',
                    is_admin: true
                  }
                }
              });

              console.log('📝 Signup result:', { 
                user: signUpData.user?.email, 
                error: signUpError?.message 
              });

              if (signUpError) throw signUpError;

              if (signUpData.user) {
                console.log('✅ Admin account created, attempting login...');
                setSuccess('Admin account created! Signing in...');
                
                // Small delay to ensure account is ready
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Try to sign in again after account creation
                const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
                  email: credentials.email,
                  password: credentials.password,
                });

                console.log('🔑 Post-creation login result:', { 
                  user: loginData?.user?.email, 
                  error: loginError?.message 
                });

                if (loginError) {
                  console.log('⚠️ Post-creation login failed, but account was created. Trying session...');
                  // Sometimes the session is already active after signup
                  const { data: session } = await supabase.auth.getSession();
                  if (session.session?.user) {
                    console.log('✅ Using existing session');
                    setSuccess('Admin login successful! Welcome to the admin dashboard.');
                    setTimeout(() => {
                      onLogin(true, session.session.user);
                    }, 1000);
                    return;
                  }
                  throw loginError;
                }
                
                if (loginData.user) {
                  console.log('✅ Login successful after account creation');
                  setSuccess('Admin login successful! Welcome to the admin dashboard.');
                  setTimeout(() => {
                    onLogin(true, loginData.user);
                  }, 1000);
                  return;
                }
              }
            }
          } catch (createError) {
            console.error('❌ Account creation failed:', createError);
            throw new Error(`Failed to create admin account: ${createError instanceof Error ? createError.message : 'Unknown error'}`);
          }
        } else {
          throw error;
        }
      } else {
        // Login successful, verify admin status
        console.log('✅ Direct login successful, verifying admin status...');
        if (data.user && data.user.email === ADMIN_EMAIL) {
          console.log('✅ Admin status verified');
          setSuccess('Admin login successful! Welcome back.');
          setTimeout(() => {
            onLogin(true, data.user);
          }, 1000);
        } else {
          throw new Error('Unauthorized: Admin access required.');
        }
      }
    } catch (error: any) {
      console.error('❌ Admin login error:', error);
      setError(error.message || 'Admin login failed. Please try again.');
      onLogin(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
    if (error) setError(''); // Clear error when user starts typing
    if (success) setSuccess(''); // Clear success when user starts typing
  };

  const handleQuickLogin = () => {
    setCredentials({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD
    });
    setError('');
    setSuccess('Ready to login with admin credentials');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <StarBorder intensity="medium" speed="medium" className="w-full max-w-md">
        <Card className="bg-gray-900/90 border-orange-500/30 backdrop-blur-md">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-orange-400" />
                </div>
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  Admin Access Only
                </Badge>
              </div>
              {onClose && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-gray-400 hover:text-white h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            
            <CardTitle className="text-2xl text-white flex items-center justify-center">
              <Lock className="w-6 h-6 mr-2 text-orange-400" />
              Pip-Vault Admin
            </CardTitle>
            <p className="text-gray-400 text-sm">
              Restricted access - Administrator login required
            </p>
            
            {/* Quick Login Button */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleQuickLogin}
              className="mt-2 border-green-500/30 text-green-400 hover:bg-green-500/10"
            >
              Use Admin Credentials
            </Button>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {(error || success) && (
                <div className={`flex items-center space-x-2 rounded-lg p-3 ${
                  error 
                    ? 'bg-red-500/10 border border-red-500/30' 
                    : 'bg-green-500/10 border border-green-500/30'
                }`}>
                  {error ? (
                    <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  ) : (
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  )}
                  <span className={`text-sm ${error ? 'text-red-400' : 'text-green-400'}`}>
                    {error || success}
                  </span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="admin-email" className="text-gray-300 flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Admin Email
                </Label>
                <Input
                  id="admin-email"
                  type="email"
                  value={credentials.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="bg-gray-800/50 border-orange-500/20 text-white placeholder-gray-400 focus:border-orange-400"
                  placeholder="Enter admin email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-password" className="text-gray-300 flex items-center">
                  <Lock className="w-4 h-4 mr-2" />
                  Admin Password
                </Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={credentials.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="bg-gray-800/50 border-orange-500/20 text-white placeholder-gray-400 focus:border-orange-400 pr-10"
                    placeholder="Enter admin password"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white h-6 w-6 p-0"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading || !credentials.email || !credentials.password}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black font-semibold py-3"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Access Admin Panel</span>
                  </div>
                )}
              </Button>
            </form>

            {/* Debug Info */}
            <div className="mt-6 p-4 bg-gray-800/30 rounded-lg border border-gray-700/50">
              <h4 className="text-sm font-semibold text-gray-300 mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-orange-400" />
                Debug Info
              </h4>
              <div className="text-xs text-gray-400 space-y-1">
                <div>• Expected Email: {ADMIN_EMAIL}</div>
                <div>• Email Match: {credentials.email === ADMIN_EMAIL ? '✅' : '❌'}</div>
                <div>• Password Length: {credentials.password.length} chars</div>
                <div>• Ready to Login: {(credentials.email === ADMIN_EMAIL && credentials.password === ADMIN_PASSWORD) ? '✅' : '❌'}</div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-4 p-4 bg-gray-800/30 rounded-lg border border-gray-700/50">
              <h4 className="text-sm font-semibold text-gray-300 mb-2 flex items-center">
                <Shield className="w-4 h-4 mr-2 text-orange-400" />
                Security Notice
              </h4>
              <div className="text-xs text-gray-400 space-y-1">
                <div>• Admin access is restricted to authorized personnel only</div>
                <div>• All admin activities are logged and monitored</div>
                <div>• Unauthorized access attempts will be reported</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );
}