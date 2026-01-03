
import React from 'react';
import { User, UserRole } from '../types';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onGoToInstall: () => void;
  isInstalled: boolean;
  users: User[];
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onGoToInstall, isInstalled, users }) => {
  const [username, setUsername] = React.useState<string>('');
  const [password, setPassword] = React.useState<string>('');
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);

  const handleSubmit = React.useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!username || !password) {
      setError('Please enter both username and password.');
      setLoading(false);
      return;
    }

    try {
      // Call login API
      // Using relative URL to go through Vite proxy (avoids CORS issues)
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Store token in localStorage
        localStorage.setItem('authToken', data.data.token);
        localStorage.setItem('tokenType', data.data.tokenType);
        localStorage.setItem('tokenExpiry', String(Date.now() + data.data.expiresIn));

        // Map API response to User type
        const user: User = {
          id: String(data.data.user.id),
          name: data.data.user.fullName,
          username: data.data.user.username,
          email: data.data.user.email,
          phone: data.data.user.mobileNumber,
          role: data.data.user.role.roleName as UserRole,
          isActive: true,
          assignedProjectIds: [],
          reportsTo: null,
        };

        onLoginSuccess(user);
      } else {
        setError(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      console.error('Login error:', err);

      // Fallback to local authentication if API is not available
      let user = users.find(u => u.username === username);

      // Failsafe: Allow 'ss'/'sss' even if DB is empty or user deleted
      if (!user && username === 'ss' && password === 'sss') {
          user = {
              id: 'dev-admin-fallback',
              name: 'LeadSarv Admin',
              username: 'ss',
              password: 'sss',
              email: 'admin@leadsarv.com',
              phone: '9876543210',
              role: 'Admin',
              isActive: true,
              assignedProjectIds: [],
          };
      }

      if (user) {
          if (user.password === password) {
              if (user.isActive) {
                  onLoginSuccess(user);
              } else {
                  setError('This account is inactive. Please contact an administrator.');
              }
          } else {
              setError('Invalid username or password.');
          }
      } else {
          setError('Unable to connect to server. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  }, [username, password, onLoginSuccess, users]);

  const handleResetWorkspace = () => {
      if(confirm("Are you sure? This will reset the installation status. Your data will persist but you will see the setup wizard again.")) {
          localStorage.removeItem('isLeadSarvInstalled');
          window.location.reload();
      }
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-full">
      {/* Left Section */}
      <div className="flex-1 bg-gradient-to-br from-[var(--primary-color)] to-[#128c7e] flex flex-col justify-center items-center p-6 sm:p-10 text-white">
        <h1 className="text-3xl sm:text-4xl font-bold mb-5 text-center">LeadSarv</h1>
        <p className="text-base sm:text-lg text-center max-w-md">
          Complete real estate management solution from pre-sales to possessions
        </p>

        <div className="mt-8 sm:mt-10 w-full max-w-md">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex justify-center items-center mr-4 text-xl">
              <i className="fas fa-home"></i>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Property Management</h3>
              <p className="text-sm opacity-80">Manage all your properties in one place</p>
            </div>
          </div>

          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex justify-center items-center mr-4 text-xl">
              <i className="fas fa-users"></i>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Client Management</h3>
              <p className="text-sm opacity-80">Track leads, clients, and communications</p>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex justify-center items-center mr-4 text-xl">
              <i className="fas fa-file-contract"></i>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Document Generation</h3>
              <p className="text-sm opacity-80">Automated documents for sales and agreements</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-[var(--medium-bg)] flex flex-col justify-center items-center p-6 sm:p-10">
        <form className="w-full max-w-md" onSubmit={handleSubmit}>
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center text-[var(--text-primary)]">
            Login to Your Account
          </h2>

          <div className="mb-5">
            <label htmlFor="username" className="block mb-2 font-medium text-[var(--text-secondary)]">
              Username
            </label>
            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 sm:p-4 rounded-md border border-[var(--border-color)] bg-[var(--dark-bg)] text-[var(--text-primary)] text-base focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block mb-2 font-medium text-[var(--text-secondary)]">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 sm:p-4 rounded-md border border-[var(--border-color)] bg-[var(--dark-bg)] text-[var(--text-primary)] text-base focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>
          
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-300 text-sm p-3 rounded-md mb-6" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 sm:p-4 bg-[var(--primary-color)] text-white rounded-md text-base font-medium cursor-pointer transition-colors hover:bg-[#128c7e] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="mt-5 text-center text-[var(--text-secondary)]">
            <p className="mb-2">
              <a href="#" className="text-[var(--primary-color)] no-underline">
                Forgot Password?
              </a>
            </p>
            {!isInstalled ? (
                <p>
                    New to LeadSarv?{' '}
                    <button
                        type="button"
                        onClick={onGoToInstall}
                        className="text-[var(--primary-color)] no-underline font-semibold bg-transparent border-none cursor-pointer hover:underline"
                    >
                        Create your workspace
                    </button>
                </p>
            ) : (
                <div className="flex flex-col gap-1">
                    <p>
                        Don't have an account?{' '}
                        <a href="#" className="text-[var(--primary-color)] no-underline">
                            Contact Admin
                        </a>
                    </p>
                    <button 
                        type="button"
                        onClick={handleResetWorkspace}
                        className="text-xs text-[var(--text-secondary)] opacity-50 hover:opacity-100 mt-2"
                    >
                        Reset Workspace (Dev)
                    </button>
                </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
