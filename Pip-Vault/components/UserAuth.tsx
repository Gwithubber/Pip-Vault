import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import StarBorder from './StarBorder';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  UserPlus, 
  X, 
  AlertTriangle,
  Github,
  Chrome,
  Settings
} from 'lucide-react';

// Import shared Supabase client
import { supabase, ADMIN_EMAIL } from '../utils/supabase/client';
import { projectId, publicAnonKey, isSupabaseConfigured, isRealSupabase, getSupabaseMode } from '../utils/supabase/info';

interface UserAuthProps {
  onSuccess: (user: any) => void;
  onClose: () => void;
}

export default function UserAuth({ onSuccess, onClose }: UserAuthProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  // Get Supabase configuration status
  const supabaseMode = getSupabaseMode();
  const needsConfiguration = supabaseMode === 'unconfigured';
  const [showSetup, setShowSetup] = useState(false); // Don't show setup since we have credentials
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const createAdminAccountFallback = async (email: string, password: string) => {
    try {
      console.log('Creating admin account directly via Supabase...');
      
      // Use direct Supabase signup as fallback
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: 'Pip-Vault Admin',
            is_admin: true
          }
        }
      });

      if (signUpError) throw signUpError;
      
      console.log('Admin account created successfully via fallback');
      return signUpData;
    } catch (error) {
      console.error('Fallback admin creation failed:', error);
      throw error;
    }
  };

  const createAdminAccount = async (email: string, password: string) => {
    try {
      console.log('Attempting server admin creation...');
      
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-ff0e37e7/create-admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Server endpoint not available');
      }

      const result = await response.json();
      console.log('Admin account created via server');
      return result;
    } catch (serverError) {
      console.log('Server creation failed, trying fallback method...');
      // Fallback to direct Supabase creation
      return await createAdminAccountFallback(email, password);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      // Supabase is now configured and ready

      // Check if this is admin login attempt
      const isAdminLogin = formData.email === ADMIN_EMAIL && formData.password === '20080827@Mosa';
      
      if (isAdminLogin) {
        setSuccess('Admin access detected...');
        
        // Try to sign in first
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (error) {
          console.log('Admin login failed, creating account:', error.message);
          
          // If login fails, create admin account
          if (error.message.includes('Invalid login credentials') || 
              error.message.includes('Email not confirmed') ||
              error.message.includes('Invalid email or password')) {
            
            setSuccess('Setting up admin account...');
            
            try {
              // Create admin account
              await createAdminAccount(formData.email, formData.password);
              
              setSuccess('Admin account created! Signing in...');
              
              // Wait for account to be ready
              await new Promise(resolve => setTimeout(resolve, 2000));
              
              // Try login again
              const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
              });

              if (loginError) {
                // Check for existing session
                const { data: session } = await supabase.auth.getSession();
                if (session.session?.user) {
                  console.log('Using existing session');
                  setSuccess('Admin access granted!');
                  setTimeout(() => onSuccess(session.session.user), 1000);
                  return;
                }
                
                // Try one more time with longer delay
                await new Promise(resolve => setTimeout(resolve, 3000));
                const { data: finalLoginData, error: finalLoginError } = await supabase.auth.signInWithPassword({
                  email: formData.email,
                  password: formData.password,
                });
                
                if (finalLoginError) {
                  throw new Error(`Login failed after account creation: ${finalLoginError.message}. The account was created but may need email confirmation. Please check your email or try again.`);
                }
                
                if (finalLoginData.user) {
                  setSuccess('Admin access granted!');
                  setTimeout(() => onSuccess(finalLoginData.user), 1000);
                  return;
                }
              } else if (loginData?.user) {
                setSuccess('Admin access granted!');
                setTimeout(() => onSuccess(loginData.user), 1000);
                return;
              }
              
            } catch (createError: any) {
              console.error('Admin account creation failed:', createError);
              throw new Error(`Failed to create admin account: ${createError.message}. Please ensure Supabase is properly configured.`);
            }
          } else {
            throw error;
          }
        } else {
          if (data.user) {
            setSuccess('Admin access granted!');
            setTimeout(() => onSuccess(data.user), 1000);
            return;
          }
        }
      } else {
        // Regular user authentication
        if (isSignUp) {
          // Sign up new user
          setSuccess('Creating your account...');
          const { data, error } = await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: {
              data: {
                full_name: formData.fullName
              }
            }
          });

          if (error) throw error;
          
          if (data.user) {
            if (data.user.email_confirmed_at) {
              setSuccess('Account created successfully! You can now access Pip-Vault.');
              setTimeout(() => onSuccess(data.user), 2000);
            } else {
              setSuccess('Account created! Please check your email to confirm your account before signing in.');
              // Don't call onSuccess yet, wait for email confirmation
            }
          }
        } else {
          // Sign in existing user
          setSuccess('Signing you in...');
          const { data, error } = await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password,
          });

          if (error) {
            if (error.message.includes('Email not confirmed')) {
              throw new Error('Please check your email and click the confirmation link before signing in.');
            }
            throw error;
          }
          
          if (data.user) {
            setSuccess('Welcome back! Redirecting to your vault...');
            setTimeout(() => onSuccess(data.user), 1000);
          }
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      setError(error.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: 'github' | 'google') => {
    try {
      setIsLoading(true);


      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin
        }
      });
      
      if (error) throw error;
    } catch (error: any) {
      console.error('Social login error:', error);
      setError(`${provider} login failed. ${error.message}`);
      setIsLoading(false);
    }
  };

  if (showSetup) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <StarBorder intensity="medium" speed="medium" className="w-full max-w-2xl">
          <Card className="bg-gray-900/90 border-green-500/30 backdrop-blur-md">
            <CardHeader className="text-center pb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-orange-400" />
                  </div>
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                    Setup Required
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-gray-400 hover:text-white h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <CardTitle className="text-2xl text-white">
                Configure Supabase
              </CardTitle>
              <p className="text-gray-400 text-sm">
                Quick setup required to enable authentication
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-400 mb-4">Step 1: Create Supabase Project</h3>
                <ol className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start">
                    <span className="bg-blue-500/20 text-blue-400 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">1</span>
                    <span>Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">supabase.com</a> and create a free account</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-500/20 text-blue-400 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">2</span>
                    <span>Click "New Project" and choose a name (e.g., "pip-vault")</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-blue-500/20 text-blue-400 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">3</span>
                    <span>Wait 2-3 minutes for your project to be ready</span>
                  </li>
                </ol>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-400 mb-4">Step 2: Get Your Credentials</h3>
                <ol className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start">
                    <span className="bg-green-500/20 text-green-400 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">1</span>
                    <span>In your Supabase dashboard, go to <strong>Settings → API</strong></span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-green-500/20 text-green-400 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">2</span>
                    <span>Copy your <strong>Project URL</strong> (looks like: https://abc123.supabase.co)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-green-500/20 text-green-400 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">3</span>
                    <span>Copy your <strong>anon/public key</strong> (starts with "eyJ")</span>
                  </li>
                </ol>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-purple-400 mb-4">Step 3: Set Environment Variables</h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <p>Add these to your hosting platform (Vercel/Netlify):</p>
                  <div className="bg-gray-800 rounded p-3 font-mono text-xs space-y-1">
                    <div>VITE_SUPABASE_PROJECT_ID=<span className="text-green-400">your-project-id</span></div>
                    <div>VITE_SUPABASE_ANON_KEY=<span className="text-green-400">your-anon-key</span></div>
                  </div>
                  <p className="text-xs text-gray-400">
                    Extract project ID from URL: https://<span className="text-green-400">project-id-here</span>.supabase.co
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button 
                  onClick={() => {
                    setShowSetup(false);
                    window.location.reload(); // Reload to check new config
                  }}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold"
                >
                  I've Configured Supabase - Continue
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setShowSetup(false)}
                  className="w-full border-gray-600 text-gray-400 hover:bg-gray-800"
                >
                  Close Setup (Will Show Again)
                </Button>
              </div>

              <div className="text-xs text-gray-500 text-center leading-relaxed">
                <strong>Need help?</strong> The setup takes about 5 minutes. Once configured, 
                admin login will work automatically and your app will be fully functional.
              </div>
            </CardContent>
          </Card>
        </StarBorder>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <StarBorder intensity="medium" speed="medium" className="w-full max-w-md">
        <Card className="bg-gray-900/90 border-green-500/30 backdrop-blur-md">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  {isSignUp ? <UserPlus className="w-5 h-5 text-green-400" /> : <User className="w-5 h-5 text-green-400" />}
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                {needsConfiguration && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowSetup(true)}
                    className="text-orange-400 hover:text-orange-300 h-8 w-8 p-0"
                    title="Setup Supabase"
                  >
                    <Settings className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-gray-400 hover:text-white h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <CardTitle className="text-2xl text-white">
              {isSignUp ? 'Join Pip-Vault' : 'Welcome Back'}
            </CardTitle>
            <p className="text-gray-400 text-sm">
              {isSignUp ? 'Start your trading journey today' : 'Access your trading vault'}
            </p>
          </CardHeader>
          
          <CardContent>




            <form onSubmit={handleSubmit} className="space-y-6">
              {(error || success) && (
                <div className={`flex items-center space-x-2 rounded-lg p-3 ${
                  error 
                    ? 'bg-red-500/10 border border-red-500/30' 
                    : 'bg-green-500/10 border border-green-500/30'
                }`}>
                  <AlertTriangle className={`w-4 h-4 flex-shrink-0 ${error ? 'text-red-400' : 'text-green-400'}`} />
                  <span className={`text-sm ${error ? 'text-red-400' : 'text-green-400'}`}>
                    {error || success}
                  </span>
                </div>
              )}

              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-gray-300 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Full Name
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className="bg-gray-800/50 border-green-500/20 text-white placeholder-gray-400 focus:border-green-400"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-300 flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="bg-gray-800/50 border-green-500/20 text-white placeholder-gray-400 focus:border-green-400"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-300 flex items-center">
                  <Lock className="w-4 h-4 mr-2" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="bg-gray-800/50 border-green-500/20 text-white placeholder-gray-400 focus:border-green-400 pr-10"
                    placeholder="Enter your password"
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
                disabled={isLoading || !formData.email || !formData.password || (isSignUp && !formData.fullName)}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-black font-semibold py-3"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    <span>{success || (isSignUp ? 'Creating Account...' : 'Signing In...')}</span>
                  </div>
                ) : (
                  <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                )}
              </Button>
            </form>

            {/* Social Login */}
            {(
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-900 text-gray-400">Or continue with</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    onClick={() => handleSocialLogin('google')}
                    disabled={isLoading}
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                  >
                    <Chrome className="w-4 h-4 mr-2" />
                    Google
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleSocialLogin('github')}
                    disabled={isLoading}
                    className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                </div>
              </div>
            )}

            {/* Toggle Sign Up/Sign In */}
            {(
              <div className="mt-6 text-center">
                <p className="text-gray-400 text-sm">
                  {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                </p>
                <Button
                  variant="link"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setError('');
                    setSuccess('');
                    setFormData({ email: '', password: '', fullName: '' });
                  }}
                  className="text-green-400 hover:text-green-300 p-0 h-auto font-normal"
                >
                  {isSignUp ? 'Sign in here' : 'Create one here'}
                </Button>
              </div>
            )}

            {/* Admin Info - Only show for debugging if needed */}
            {formData.email === ADMIN_EMAIL && (
              <div className="mt-6 p-4 bg-orange-500/10 rounded-lg border border-orange-500/30">
                <p className="text-xs text-orange-400 leading-relaxed">
                  <strong>Admin Access:</strong> System will automatically create and confirm your admin account if it doesn't exist.
                </p>
              </div>
            )}

            {/* Terms Notice */}
            <div className="mt-6 p-4 bg-gray-800/30 rounded-lg border border-gray-700/50">
              <p className="text-xs text-gray-400 leading-relaxed">
                By {isSignUp ? 'creating an account' : 'signing in'}, you agree to our Terms of Service 
                and Privacy Policy. Your data is secure and encrypted.
              </p>
            </div>
          </CardContent>
        </Card>
      </StarBorder>
    </div>
  );
}