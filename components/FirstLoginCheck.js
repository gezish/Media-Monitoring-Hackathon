function FirstLoginCheck({ children }) {
  const [loading, setLoading] = React.useState(true);
  const [needsMfa, setNeedsMfa] = React.useState(false);
  const [userId, setUserId] = React.useState('');
  const navigate = ReactRouterDOM.useNavigate();
  
  React.useEffect(() => {
    const checkMfaStatus = async () => {
      try {
        // First get current user info
        const { data: userData, error: userError } = await window.ezsite.apis.getUserInfo();
        if (userError) throw userError;
        
        if (userData) {
          setUserId(userData.ID);
          
          // Check if user has MFA set up (query user_mfa table)
          // Table ID for user_mfa is 3151
          const { data: mfaData, error: mfaError } = await window.ezsite.apis.tablePage(3151, {
            PageNo: 1,
            PageSize: 1,
            OrderByField: "ID",
            IsAsc: false,
            Filters: [
              {
                name: "user_id",
                op: "Equal",
                value: userData.ID
              }
            ]
          });
          
          if (mfaError) throw mfaError;
          
          // If user has no MFA records or MFA is not enabled, they need to set it up
          if (!mfaData || mfaData.List.length === 0 || !mfaData.List[0].is_enabled) {
            setNeedsMfa(true);
          }
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error checking MFA status:', error);
        setLoading(false);
      }
    };
    
    checkMfaStatus();
  }, [navigate]);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (needsMfa) {
    // Redirect to MFA setup
    return <ReactRouterDOM.Navigate to="/mfa-setup" />;
  }
  
  // User has MFA set up, continue to requested page
  return children;
}</parameter>
</invoke>