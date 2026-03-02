function Dashboard({ selectedLanguage }) {
  const [showMfaPrompt, setShowMfaPrompt] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [needsMfa, setNeedsMfa] = React.useState(false);
  const navigate = ReactRouterDOM.useNavigate();

  // Check if the user has MFA set up, and if not, redirect them to the MFA setup page
  React.useEffect(() => {
    const checkMfaStatus = async () => {
      try {
        // First get current user info
        const { data: userData, error: userError } = await window.ezsite.apis.getUserInfo();
        if (userError) throw userError;

        if (userData) {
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
            }]

          });

          if (mfaError) throw mfaError;

          // If user has no MFA records or MFA is not enabled, they need to set it up
          if (!mfaData || mfaData.List.length === 0 || !mfaData.List[0].is_enabled) {
            // Redirect to MFA setup page
            navigate('/mfa-setup');
            return;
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
  // Sample data for dashboard
  const [mediaStats, setMediaStats] = React.useState({
    totalMentions: 1243,
    socialMedia: 782,
    news: 345,
    tv: 76,
    radio: 40,
    growthRate: 12.4,
    sentimentPositive: 45,
    sentimentNeutral: 30,
    sentimentNegative: 25
  });

  const [trendingTopics, setTrendingTopics] = React.useState([
  { name: 'Network Coverage', mentions: 213, sentiment: 'positive', growth: 28 },
  { name: 'Customer Service', mentions: 187, sentiment: 'neutral', growth: 5 },
  { name: 'Data Pricing', mentions: 154, sentiment: 'negative', growth: -12 },
  { name: 'New Services', mentions: 132, sentiment: 'positive', growth: 42 },
  { name: 'Competitors', mentions: 98, sentiment: 'neutral', growth: -3 }]
  );

  const [recentMentions, setRecentMentions] = React.useState([
  {
    id: 1,
    source: 'Twitter',
    author: 'MobileUser123',
    text: 'Just upgraded to Safaricom Ethiopia, and the network coverage is excellent! #HappyCustomer',
    sentiment: 'positive',
    time: '10 minutes ago',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 2,
    source: 'Addis Standard',
    author: 'Tech Reporter',
    text: 'Safaricom Ethiopia introduces new data packages aimed at business users, expanding their service offerings.',
    sentiment: 'neutral',
    time: '2 hours ago',
    image: 'https://randomuser.me/api/portraits/women/55.jpg'
  },
  {
    id: 3,
    source: 'EBC News',
    author: 'News Anchor',
    text: 'Customer complaints about Safaricom Ethiopia customer service waiting times are increasing according to recent reports.',
    sentiment: 'negative',
    time: '5 hours ago',
    image: 'https://randomuser.me/api/portraits/men/67.jpg'
  }]
  );

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':return 'text-green-500';
      case 'negative':return 'text-red-500';
      default:return 'text-yellow-500';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':return 'fa-smile';
      case 'negative':return 'fa-frown';
      default:return 'fa-meh';
    }
  };

  // Show loading spinner while checking MFA status
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900" data-id="ff1djct6j" data-path="components/Dashboard.js">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#008C44]" data-id="cw2uwunbn" data-path="components/Dashboard.js"></div>
      </div>);

  }

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 bg-[#121212] min-h-screen" data-id="h16bk33wg" data-path="components/Dashboard.js">
      <div className="mb-8" data-id="i0svp6stm" data-path="components/Dashboard.js">
        <h1 className="text-3xl font-bold text-white" data-id="u0qwskyts" data-path="components/Dashboard.js">Media Monitoring Dashboard</h1>
        <p className="text-gray-400 mt-1" data-id="i15w2fnww" data-path="components/Dashboard.js">Real-time insights into Safaricom Ethiopia's media presence</p>
      </div>
      
      {/* Stats Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-id="aflt23dfw" data-path="components/Dashboard.js">
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="vbqzohdk9" data-path="components/Dashboard.js">
          <div className="flex justify-between items-start" data-id="gaqk150xr" data-path="components/Dashboard.js">
            <div data-id="s84nl1ej7" data-path="components/Dashboard.js">
              <p className="text-gray-400 text-sm" data-id="h7ci9o0cp" data-path="components/Dashboard.js">Total Mentions</p>
              <h3 className="text-3xl font-bold text-white mt-1" data-id="m55tvdct8" data-path="components/Dashboard.js">{mediaStats.totalMentions}</h3>
            </div>
            <div className="bg-[#008C44]/20 p-3 rounded-lg" data-id="tdf3i4r0c" data-path="components/Dashboard.js">
              <i className="fas fa-comments text-[#008C44]" data-id="pxrs420tq" data-path="components/Dashboard.js"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm" data-id="e6e92ilyr" data-path="components/Dashboard.js">
            <i className="fas fa-arrow-up text-green-500 mr-1" data-id="fw4pu390v" data-path="components/Dashboard.js"></i>
            <span className="text-green-500" data-id="x6h97axm4" data-path="components/Dashboard.js">{mediaStats.growthRate}%</span>
            <span className="text-gray-400 ml-2" data-id="eyb5g827q" data-path="components/Dashboard.js">from last week</span>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="bmlfmye7p" data-path="components/Dashboard.js">
          <div className="flex justify-between items-start" data-id="l0up1qxcm" data-path="components/Dashboard.js">
            <div data-id="kcyfg9jma" data-path="components/Dashboard.js">
              <p className="text-gray-400 text-sm" data-id="chbo29ist" data-path="components/Dashboard.js">Social Media</p>
              <h3 className="text-3xl font-bold text-white mt-1" data-id="3w936cmnl" data-path="components/Dashboard.js">{mediaStats.socialMedia}</h3>
            </div>
            <div className="bg-[#008C44]/20 p-3 rounded-lg" data-id="hrwft4uxs" data-path="components/Dashboard.js">
              <i className="fas fa-hashtag text-[#008C44]" data-id="g3rna4v5k" data-path="components/Dashboard.js"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm" data-id="n7rfl8gyw" data-path="components/Dashboard.js">
            <span className="text-gray-400" data-id="oaj6tqig3" data-path="components/Dashboard.js">62.9% of total mentions</span>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="njzno1idn" data-path="components/Dashboard.js">
          <div className="flex justify-between items-start" data-id="8rervwe6s" data-path="components/Dashboard.js">
            <div data-id="vzge0dwvp" data-path="components/Dashboard.js">
              <p className="text-gray-400 text-sm" data-id="qsogz73eb" data-path="components/Dashboard.js">News Articles</p>
              <h3 className="text-3xl font-bold text-white mt-1" data-id="s6ggs0d76" data-path="components/Dashboard.js">{mediaStats.news}</h3>
            </div>
            <div className="bg-[#E60000]/20 p-3 rounded-lg" data-id="73m73fw3q" data-path="components/Dashboard.js">
              <i className="fas fa-newspaper text-[#E60000]" data-id="kfg7411if" data-path="components/Dashboard.js"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm" data-id="7mnf6j1ud" data-path="components/Dashboard.js">
            <span className="text-gray-400" data-id="imkx19fbe" data-path="components/Dashboard.js">27.8% of total mentions</span>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="2smsfaaoh" data-path="components/Dashboard.js">
          <div className="flex justify-between items-start" data-id="u7b9lv0x3" data-path="components/Dashboard.js">
            <div data-id="4fft86qe2" data-path="components/Dashboard.js">
              <p className="text-gray-400 text-sm" data-id="soz3xm3hi" data-path="components/Dashboard.js">Broadcast (TV/Radio)</p>
              <h3 className="text-3xl font-bold text-white mt-1" data-id="tbfqyr1ms" data-path="components/Dashboard.js">{mediaStats.tv + mediaStats.radio}</h3>
            </div>
            <div className="bg-[#008C44]/20 p-3 rounded-lg" data-id="z4jneh0w9" data-path="components/Dashboard.js">
              <i className="fas fa-tv text-[#008C44]" data-id="v3b446zlb" data-path="components/Dashboard.js"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm" data-id="ahhd29ata" data-path="components/Dashboard.js">
            <span className="text-gray-400" data-id="efxll8c4h" data-path="components/Dashboard.js">9.3% of total mentions</span>
          </div>
        </div>
      </div>
      
      {/* Sentiment Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8" data-id="af0c1hvbi" data-path="components/Dashboard.js">
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 lg:col-span-2" data-id="kdaofeczj" data-path="components/Dashboard.js">
          <h3 className="text-xl font-semibold text-white mb-4" data-id="or3bm9e59" data-path="components/Dashboard.js">Sentiment Analysis</h3>
          <div className="flex items-center justify-around h-64" data-id="kkf3147ho" data-path="components/Dashboard.js">
            <div className="flex flex-col items-center" data-id="0a497ujdh" data-path="components/Dashboard.js">
              <div className="w-32 h-32 rounded-full bg-[#1E1E1E] border-8 border-green-500 flex items-center justify-center mb-4" data-id="z7febfvs6" data-path="components/Dashboard.js">
                <span className="text-2xl font-bold text-white" data-id="oprrgwsx3" data-path="components/Dashboard.js">{mediaStats.sentimentPositive}%</span>
              </div>
              <span className="text-green-500 flex items-center" data-id="m33eroxy6" data-path="components/Dashboard.js">
                <i className="far fa-smile mr-2 text-xl" data-id="xhm1fqyim" data-path="components/Dashboard.js"></i> Positive
              </span>
            </div>
            
            <div className="flex flex-col items-center" data-id="ry48xomfc" data-path="components/Dashboard.js">
              <div className="w-32 h-32 rounded-full bg-[#1E1E1E] border-8 border-yellow-500 flex items-center justify-center mb-4" data-id="4phfci7w9" data-path="components/Dashboard.js">
                <span className="text-2xl font-bold text-white" data-id="eqcc4mswr" data-path="components/Dashboard.js">{mediaStats.sentimentNeutral}%</span>
              </div>
              <span className="text-yellow-500 flex items-center" data-id="aifx6kjx6" data-path="components/Dashboard.js">
                <i className="far fa-meh mr-2 text-xl" data-id="47sm4s58r" data-path="components/Dashboard.js"></i> Neutral
              </span>
            </div>
            
            <div className="flex flex-col items-center" data-id="8x1ukkiyd" data-path="components/Dashboard.js">
              <div className="w-32 h-32 rounded-full bg-[#1E1E1E] border-8 border-red-500 flex items-center justify-center mb-4" data-id="81utwvcpt" data-path="components/Dashboard.js">
                <span className="text-2xl font-bold text-white" data-id="zxx3cqaof" data-path="components/Dashboard.js">{mediaStats.sentimentNegative}%</span>
              </div>
              <span className="text-red-500 flex items-center" data-id="0f1my1lk5" data-path="components/Dashboard.js">
                <i className="far fa-frown mr-2 text-xl" data-id="m726vvn18" data-path="components/Dashboard.js"></i> Negative
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="1iyyvbyk8" data-path="components/Dashboard.js">
          <h3 className="text-xl font-semibold text-white mb-4" data-id="1x1585ojg" data-path="components/Dashboard.js">Trending Topics</h3>
          <div className="space-y-4" data-id="1n5go9a3y" data-path="components/Dashboard.js">
            {trendingTopics.map((topic, index) =>
            <div key={index} className="flex items-center justify-between" data-id="mcz5rys5x" data-path="components/Dashboard.js">
                <div className="flex items-center" data-id="qhrg68y1k" data-path="components/Dashboard.js">
                  <i className={`far ${getSentimentIcon(topic.sentiment)} ${getSentimentColor(topic.sentiment)} mr-3`} data-id="r53t1fxz6" data-path="components/Dashboard.js"></i>
                  <span className="text-white" data-id="spsrvei5d" data-path="components/Dashboard.js">{topic.name}</span>
                </div>
                <div className="flex items-center" data-id="is8p6s53w" data-path="components/Dashboard.js">
                  <span className="text-gray-400 mr-2" data-id="288k52kh8" data-path="components/Dashboard.js">{topic.mentions}</span>
                  <div className={`flex items-center ${topic.growth >= 0 ? 'text-green-500' : 'text-red-500'}`} data-id="1sey29jkp" data-path="components/Dashboard.js">
                    <i className={`fas fa-arrow-${topic.growth >= 0 ? 'up' : 'down'} text-xs mr-1`} data-id="y9f543s4n" data-path="components/Dashboard.js"></i>
                    <span className="text-xs" data-id="1a4r0vw4y" data-path="components/Dashboard.js">{Math.abs(topic.growth)}%</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Recent Mentions */}
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 mb-8" data-id="cext8bgof" data-path="components/Dashboard.js">
        <div className="flex justify-between items-center mb-4" data-id="r8ggobjhq" data-path="components/Dashboard.js">
          <h3 className="text-xl font-semibold text-white" data-id="bw6082gud" data-path="components/Dashboard.js">Recent Mentions</h3>
          <button className="text-[#008C44] hover:text-[#008C44]/80 text-sm flex items-center" data-id="8t9waxqn5" data-path="components/Dashboard.js">
            View All <i className="fas fa-arrow-right ml-2" data-id="q8h0q4i78" data-path="components/Dashboard.js"></i>
          </button>
        </div>
        <div className="space-y-4" data-id="tex8xawlt" data-path="components/Dashboard.js">
          {recentMentions.map((mention) =>
          <div key={mention.id} className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="w6ly31oqk" data-path="components/Dashboard.js">
              <div className="flex items-start" data-id="ts4bbsx0a" data-path="components/Dashboard.js">
                <img src={mention.image} alt={mention.author} className="w-12 h-12 rounded-full mr-4" data-id="v5q31fowq" data-path="components/Dashboard.js" />
                <div className="flex-1" data-id="1548ia3fb" data-path="components/Dashboard.js">
                  <div className="flex justify-between" data-id="y0tk6mw3m" data-path="components/Dashboard.js">
                    <div data-id="a59f1vm02" data-path="components/Dashboard.js">
                      <span className="text-white font-medium" data-id="g0fmcgjj2" data-path="components/Dashboard.js">{mention.author}</span>
                      <span className="text-gray-400 mx-2" data-id="h45xbcx00" data-path="components/Dashboard.js">•</span>
                      <span className="text-[#008C44]" data-id="zcknjp3wf" data-path="components/Dashboard.js">{mention.source}</span>
                    </div>
                    <span className="text-gray-400 text-sm" data-id="852tjp0vw" data-path="components/Dashboard.js">{mention.time}</span>
                  </div>
                  <p className="text-gray-300 mt-2" data-id="4x8untjkj" data-path="components/Dashboard.js">{mention.text}</p>
                  <div className="mt-3 flex items-center" data-id="pawj84rf2" data-path="components/Dashboard.js">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                  mention.sentiment === 'positive' ? 'bg-green-500/20 text-green-500' :
                  mention.sentiment === 'negative' ? 'bg-red-500/20 text-red-500' :
                  'bg-yellow-500/20 text-yellow-500'}`
                  } data-id="2g7cfj8xe" data-path="components/Dashboard.js">
                      <i className={`far ${getSentimentIcon(mention.sentiment)} mr-1`} data-id="qncwjn8kz" data-path="components/Dashboard.js"></i>
                      {mention.sentiment.charAt(0).toUpperCase() + mention.sentiment.slice(1)}
                    </span>
                    <div className="ml-auto flex space-x-2" data-id="1jg0dhwgh" data-path="components/Dashboard.js">
                      <button className="text-gray-400 hover:text-white" data-id="vyfhvs12f" data-path="components/Dashboard.js">
                        <i className="fas fa-flag" data-id="ngdxbqf56" data-path="components/Dashboard.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="lqdo01gop" data-path="components/Dashboard.js">
                        <i className="fas fa-star" data-id="q46e6swwt" data-path="components/Dashboard.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="d2ftr68mn" data-path="components/Dashboard.js">
                        <i className="fas fa-share-alt" data-id="6xj6pqrai" data-path="components/Dashboard.js"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Media Coverage Map */}
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="ksaclb0j6" data-path="components/Dashboard.js">
        <h3 className="text-xl font-semibold text-white mb-4" data-id="3gmlbevri" data-path="components/Dashboard.js">Geographic Distribution</h3>
        <div className="h-80 flex items-center justify-center bg-[#252525] rounded-lg border border-gray-700" data-id="qlcw8n5vj" data-path="components/Dashboard.js">
          <div className="text-center" data-id="znts9xe5b" data-path="components/Dashboard.js">
            <i className="fas fa-map-marked-alt text-6xl text-[#008C44] opacity-50 mb-3" data-id="3goiio1hd" data-path="components/Dashboard.js"></i>
            <p className="text-white" data-id="xqn4vwf6a" data-path="components/Dashboard.js">Interactive map showing geographic distribution of mentions across Ethiopia</p>
            <button className="mt-4 bg-[#008C44]/20 text-[#008C44] px-4 py-2 rounded-lg hover:bg-[#008C44]/30 transition-colors" data-id="tmfa1w0s0" data-path="components/Dashboard.js">
              Explore Map
            </button>
          </div>
        </div>
      </div>
    </div>);

}