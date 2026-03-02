function ResetPassword() {
  const navigate = ReactRouterDOM.useNavigate();
  const [token, setToken] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  const [countdown, setCountdown] = React.useState(null);

  React.useEffect(() => {
    // Extract token from URL
    const urlParams = new URLSearchParams(window.location.search);
    const tokenParam = urlParams.get('token');
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, []);

  React.useEffect(() => {
    if (countdown !== null && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      navigate('/');
    }
  }, [countdown, navigate]);

  const validateForm = () => {
    if (!password || !confirmPassword) {
      setError('All fields are required');
      return false;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) return;
    if (!token) {
      setError('Reset token is missing. Please use the link from your email.');
      return;
    }

    try {
      setLoading(true);
      const { error } = await window.ezsite.apis.resetPassword({
        token: token,
        password: password
      });

      if (error) throw error;

      setSuccess('Password has been reset successfully!');
      setPassword('');
      setConfirmPassword('');

      // Start countdown for redirect
      setCountdown(5);
    } catch (err) {
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8" data-id="b16r2bsid" data-path="components/ResetPassword.js">
      <div className="sm:mx-auto sm:w-full sm:max-w-md" data-id="nd64w74p8" data-path="components/ResetPassword.js">
        <h2 className="text-center text-3xl font-extrabold text-white" data-id="e1c6djoly" data-path="components/ResetPassword.js">
          Reset Your Password
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md" data-id="qqi9md40y" data-path="components/ResetPassword.js">
        <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10" data-id="jg1aj3ufi" data-path="components/ResetPassword.js">
          {success ?
          <div className="text-center" data-id="qsp2fkhdr" data-path="components/ResetPassword.js">
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6" role="alert" data-id="4ssbzhc4g" data-path="components/ResetPassword.js">
                <p data-id="59kcfrm8l" data-path="components/ResetPassword.js">{success}</p>
              </div>
              <p className="text-white mb-4" data-id="w5rcb34dx" data-path="components/ResetPassword.js">Redirecting to login page in {countdown} seconds...</p>
              <button
              onClick={() => navigate('/')}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500" data-id="pz95s6ns0" data-path="components/ResetPassword.js">

                Go to Login Now
              </button>
            </div> :
          !token ?
          <div className="text-center" data-id="0oe4xaoro" data-path="components/ResetPassword.js">
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded relative mb-6" role="alert" data-id="c2ikxdmqp" data-path="components/ResetPassword.js">
                <p data-id="0xzeaws8y" data-path="components/ResetPassword.js">No reset token found. Please use the link from your password reset email.</p>
              </div>
              <button
              onClick={() => navigate('/')}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500" data-id="sjnhamxyx" data-path="components/ResetPassword.js">

                Return to Login
              </button>
            </div> :

          <form className="space-y-6" onSubmit={handleSubmit} data-id="3mijqt3bv" data-path="components/ResetPassword.js">
              {error &&
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert" data-id="n53w9rsn0" data-path="components/ResetPassword.js">
                  <span className="block sm:inline" data-id="lx5e5i71w" data-path="components/ResetPassword.js">{error}</span>
                </div>
            }

              <div data-id="cibnj58vo" data-path="components/ResetPassword.js">
                <label htmlFor="password" className="block text-sm font-medium text-gray-300" data-id="2ywc0u814" data-path="components/ResetPassword.js">
                  New Password
                </label>
                <div className="mt-1" data-id="tas0it2pa" data-path="components/ResetPassword.js">
                  <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" data-id="c5hlekhll" data-path="components/ResetPassword.js" />

                </div>
              </div>

              <div data-id="uxg7mv92u" data-path="components/ResetPassword.js">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300" data-id="6vy1z6zn4" data-path="components/ResetPassword.js">
                  Confirm New Password
                </label>
                <div className="mt-1" data-id="nlp7w3bco" data-path="components/ResetPassword.js">
                  <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" data-id="hfajx0nyh" data-path="components/ResetPassword.js" />

                </div>
              </div>

              <div data-id="n1sou5k8m" data-path="components/ResetPassword.js">
                <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`
                } data-id="xm35gn5uk" data-path="components/ResetPassword.js">

                  {loading ?
                <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" data-id="jxk30xess" data-path="components/ResetPassword.js">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" data-id="7z4mz38yv" data-path="components/ResetPassword.js"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" data-id="ebpdzffqz" data-path="components/ResetPassword.js"></path>
                      </svg>
                      Resetting Password...
                    </> :

                'Reset Password'
                }
                </button>
              </div>
              
              <div className="text-center mt-4" data-id="iwco9eb3x" data-path="components/ResetPassword.js">
                <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm text-blue-400 hover:text-blue-300" data-id="lw06qrgm6" data-path="components/ResetPassword.js">

                  Return to Login
                </button>
              </div>
            </form>
          }
        </div>
      </div>
    </div>);

}