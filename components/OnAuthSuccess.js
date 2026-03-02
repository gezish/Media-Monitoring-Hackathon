function OnAuthSuccess() {
  const navigate = ReactRouterDOM.useNavigate();
  const [countdown, setCountdown] = React.useState(5);

  React.useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      navigate('/');
    }
  }, [countdown, navigate]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8" data-id="9e1y7u1bc" data-path="components/OnAuthSuccess.js">
      <div className="sm:mx-auto sm:w-full sm:max-w-md" data-id="glolzkp5i" data-path="components/OnAuthSuccess.js">
        <div className="flex justify-center" data-id="79e6hqigf" data-path="components/OnAuthSuccess.js">
          <div className="bg-green-500 rounded-full p-3" data-id="l3uw2kpbv" data-path="components/OnAuthSuccess.js">
            <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-id="6a9amv3q8" data-path="components/OnAuthSuccess.js">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" data-id="c68l64p89" data-path="components/OnAuthSuccess.js" />
            </svg>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-white" data-id="lm4gzfcdr" data-path="components/OnAuthSuccess.js">
          Registration Complete!
        </h2>
        <p className="mt-2 text-center text-sm text-gray-400" data-id="u3ljqvfl5" data-path="components/OnAuthSuccess.js">
          Your account has been successfully created.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md" data-id="ibs96qjsd" data-path="components/OnAuthSuccess.js">
        <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center" data-id="uum5j2see" data-path="components/OnAuthSuccess.js">
          <p className="text-white mb-6" data-id="a2sqc3phc" data-path="components/OnAuthSuccess.js">You will be redirected to the login page in {countdown} seconds.</p>
          <button
            onClick={() => navigate('/')}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500" data-id="qebfjby2i" data-path="components/OnAuthSuccess.js">

            Go to Login Now
          </button>
        </div>
      </div>
    </div>);

}