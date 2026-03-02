function SentimentAnalysis({ selectedLanguage }) {
  const [timeframe, setTimeframe] = React.useState('month');
  const [mediaType, setMediaType] = React.useState('all');
  const [topicFilter, setTopicFilter] = React.useState('all');
  const [showPrediction, setShowPrediction] = React.useState(false);
  const [selectedModel, setSelectedModel] = React.useState('basic');
  const [predictionInput, setPredictionInput] = React.useState('');
  const [predictionResult, setPredictionResult] = React.useState(null);
  const [predictionLoading, setPredictionLoading] = React.useState(false);
  const [connectedModels, setConnectedModels] = React.useState([
  { id: 'basic', name: 'Basic Sentiment Classifier', accuracy: '75%', status: 'connected' },
  { id: 'advanced', name: 'Advanced NLP Model', accuracy: '89%', status: 'connected' },
  { id: 'multilingual', name: 'Multilingual Analyzer', accuracy: '82%', status: 'connected' },
  { id: 'custom', name: 'Custom Trained Model', accuracy: '91%', status: 'disconnected' }]
  );

  // Sample sentiment data
  const sentimentTrend = [
  { date: 'May 1', positive: 42, neutral: 38, negative: 20 },
  { date: 'May 8', positive: 45, neutral: 35, negative: 20 },
  { date: 'May 15', positive: 39, neutral: 36, negative: 25 },
  { date: 'May 22', positive: 35, neutral: 38, negative: 27 },
  { date: 'May 29', positive: 32, neutral: 40, negative: 28 },
  { date: 'June 5', positive: 38, neutral: 37, negative: 25 },
  { date: 'June 12', positive: 45, neutral: 30, negative: 25 }];


  const topicSentiment = [
  { topic: 'Network Coverage', positive: 60, neutral: 25, negative: 15 },
  { topic: 'Customer Service', positive: 35, neutral: 30, negative: 35 },
  { topic: 'Pricing', positive: 30, neutral: 35, negative: 35 },
  { topic: 'App Performance', positive: 55, neutral: 35, negative: 10 },
  { topic: 'Competition', positive: 20, neutral: 50, negative: 30 },
  { topic: 'Promotions', positive: 65, neutral: 25, negative: 10 }];


  const mediaSentiment = [
  { source: 'Twitter', positive: 40, neutral: 30, negative: 30, volume: 450 },
  { source: 'Facebook', positive: 45, neutral: 35, negative: 20, volume: 380 },
  { source: 'Telegram', positive: 35, neutral: 30, negative: 35, volume: 310 },
  { source: 'News Portals', positive: 50, neutral: 40, negative: 10, volume: 200 },
  { source: 'TV Broadcasts', positive: 60, neutral: 30, negative: 10, volume: 120 },
  { source: 'Radio Mentions', positive: 55, neutral: 35, negative: 10, volume: 90 }];


  const sentimentByLanguage = [
  { language: 'Amharic', positive: 45, neutral: 35, negative: 20, volume: 520 },
  { language: 'English', positive: 50, neutral: 30, negative: 20, volume: 480 },
  { language: 'Afaan Oromoo', positive: 40, neutral: 40, negative: 20, volume: 320 },
  { language: 'Tigrigna', positive: 35, neutral: 45, negative: 20, volume: 180 },
  { language: 'Af-Somali', positive: 45, neutral: 40, negative: 15, volume: 120 },
  { language: 'Afar', positive: 50, neutral: 35, negative: 15, volume: 80 }];


  // Sample data for sentiment indicators
  const sentimentData = {
    overall: { positive: 45, neutral: 35, negative: 20 },
    previousPeriod: { positive: 40, neutral: 38, negative: 22 },
    change: { positive: 5, neutral: -3, negative: -2 }
  };

  const keywordAnalysis = [
  { keyword: 'network', count: 238, sentiment: 'negative' },
  { keyword: 'service', count: 195, sentiment: 'neutral' },
  { keyword: 'data', count: 186, sentiment: 'positive' },
  { keyword: 'coverage', count: 172, sentiment: 'negative' },
  { keyword: 'price', count: 154, sentiment: 'negative' },
  { keyword: 'speed', count: 138, sentiment: 'positive' },
  { keyword: 'customer', count: 126, sentiment: 'neutral' },
  { keyword: 'satisfaction', count: 115, sentiment: 'positive' },
  { keyword: 'issue', count: 108, sentiment: 'negative' },
  { keyword: 'quality', count: 95, sentiment: 'positive' }];


  const getTimeframeText = () => {
    switch (timeframe) {
      case 'week':return 'Past 7 days';
      case 'month':return 'Past 30 days';
      case 'quarter':return 'Past 3 months';
      case 'year':return 'Past 12 months';
      default:return 'Past 30 days';
    }
  };

  const getSentimentClass = (sentiment) => {
    switch (sentiment) {
      case 'positive':return 'text-green-500';
      case 'negative':return 'text-red-500';
      default:return 'text-yellow-500';
    }
  };

  const getChangeClass = (value) => {
    return value >= 0 ? 'text-green-500' : 'text-red-500';
  };

  const getChangeIcon = (value) => {
    return value >= 0 ? 'fa-arrow-up' : 'fa-arrow-down';
  };

  // Run sentiment prediction on input text
  const runPrediction = () => {
    if (!predictionInput.trim()) return;

    setPredictionLoading(true);

    // Simulate API call to prediction model
    setTimeout(() => {
      // Generate a mock result based on the selected model
      let result;

      // Check for positive/negative keywords as a simple simulation
      const input = predictionInput.toLowerCase();
      const positiveWords = ['good', 'great', 'excellent', 'amazing', 'love', 'best', 'fantastic'];
      const negativeWords = ['bad', 'poor', 'terrible', 'worst', 'hate', 'awful', 'disappointing'];

      const positiveCount = positiveWords.filter((word) => input.includes(word)).length;
      const negativeCount = negativeWords.filter((word) => input.includes(word)).length;

      let baseScore;
      if (positiveCount > negativeCount) {
        baseScore = 0.5 + positiveCount * 0.1;
      } else if (negativeCount > positiveCount) {
        baseScore = 0.5 - negativeCount * 0.1;
      } else {
        baseScore = 0.5 + (Math.random() * 0.2 - 0.1); // Slight random variation around neutral
      }

      // Adjust based on model
      let confidence;
      switch (selectedModel) {
        case 'advanced':
          // More precise scores with higher confidence
          baseScore = Math.min(Math.max(baseScore * 1.1, 0), 1);
          confidence = 0.85 + Math.random() * 0.1;
          break;
        case 'multilingual':
          // Similar accuracy but with different confidence level
          baseScore = Math.min(Math.max(baseScore * 1.05, 0), 1);
          confidence = 0.8 + Math.random() * 0.1;
          break;
        case 'custom':
          // Most accurate
          baseScore = Math.min(Math.max(baseScore * 1.15, 0), 1);
          confidence = 0.9 + Math.random() * 0.08;
          break;
        default: // basic
          confidence = 0.7 + Math.random() * 0.15;
      }

      // Round to 2 decimal places
      baseScore = Math.round(baseScore * 100) / 100;
      confidence = Math.round(confidence * 100) / 100;

      // Determine sentiment classification
      let sentiment;
      if (baseScore >= 0.7) {
        sentiment = 'positive';
      } else if (baseScore <= 0.3) {
        sentiment = 'negative';
      } else {
        sentiment = 'neutral';
      }

      result = {
        score: baseScore,
        confidence: confidence,
        sentiment: sentiment,
        model: connectedModels.find((m) => m.id === selectedModel).name,
        timestamp: new Date().toISOString()
      };

      setPredictionResult(result);
      setPredictionLoading(false);
    }, 1500);
  };

  // Toggle model connection status
  const toggleModelConnection = (modelId) => {
    setConnectedModels((models) =>
    models.map((model) =>
    model.id === modelId ?
    { ...model, status: model.status === 'connected' ? 'disconnected' : 'connected' } :
    model
    )
    );

    // If we disconnect the currently selected model, switch to another connected one
    const updatedModels = connectedModels.map((model) =>
    model.id === modelId ?
    { ...model, status: model.status === 'connected' ? 'disconnected' : 'connected' } :
    model
    );

    const currentModelWillBeDisconnected =
    modelId === selectedModel &&
    connectedModels.find((m) => m.id === modelId).status === 'connected';

    if (currentModelWillBeDisconnected) {
      const nextConnectedModel = updatedModels.find((m) => m.status === 'connected');
      if (nextConnectedModel) {
        setSelectedModel(nextConnectedModel.id);
      }
    }
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 bg-[#121212] min-h-screen" data-id="3t2wwo2s7" data-path="components/SentimentAnalysis.js">
      <div className="mb-8" data-id="sawyryrgd" data-path="components/SentimentAnalysis.js">
        <h1 className="text-3xl font-bold text-white" data-id="t0hw6y0aw" data-path="components/SentimentAnalysis.js">Sentiment Analysis</h1>
        <p className="text-gray-400 mt-1" data-id="vynyxtedo" data-path="components/SentimentAnalysis.js">Track and analyze public sentiment towards Safaricom Ethiopia</p>
      </div>
      
      {/* Filters */}
      <div className="bg-[#1E1E1E] rounded-xl p-5 border border-gray-800 mb-6" data-id="24y4ax8se" data-path="components/SentimentAnalysis.js">
        <div className="flex flex-wrap gap-4 items-center" data-id="gkipo4bjq" data-path="components/SentimentAnalysis.js">
          <div data-id="kx2gd7wbt" data-path="components/SentimentAnalysis.js">
            <label className="block text-sm text-gray-400 mb-1" data-id="947hh6ha2" data-path="components/SentimentAnalysis.js">Time Period</label>
            <select
              className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)} data-id="rsprse4dy" data-path="components/SentimentAnalysis.js">

              <option value="week" data-id="q2z7s0b31" data-path="components/SentimentAnalysis.js">Past Week</option>
              <option value="month" data-id="no7hgnfsc" data-path="components/SentimentAnalysis.js">Past Month</option>
              <option value="quarter" data-id="sca5jlolg" data-path="components/SentimentAnalysis.js">Past 3 Months</option>
              <option value="year" data-id="c47kv543c" data-path="components/SentimentAnalysis.js">Past Year</option>
            </select>
          </div>
          
          <div data-id="y5n8ajh5u" data-path="components/SentimentAnalysis.js">
            <label className="block text-sm text-gray-400 mb-1" data-id="h01gepxeu" data-path="components/SentimentAnalysis.js">Media Type</label>
            <select
              className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
              value={mediaType}
              onChange={(e) => setMediaType(e.target.value)} data-id="f8izz87sq" data-path="components/SentimentAnalysis.js">

              <option value="all" data-id="3ro1x5yjr" data-path="components/SentimentAnalysis.js">All Media</option>
              <option value="social" data-id="6xm9bw2x0" data-path="components/SentimentAnalysis.js">Social Media</option>
              <option value="news" data-id="mfe24koem" data-path="components/SentimentAnalysis.js">News</option>
              <option value="tv" data-id="hc4x3279t" data-path="components/SentimentAnalysis.js">TV</option>
              <option value="radio" data-id="pqgiw9tjt" data-path="components/SentimentAnalysis.js">Radio</option>
            </select>
          </div>
          
          <div data-id="0s1cjgtzr" data-path="components/SentimentAnalysis.js">
            <label className="block text-sm text-gray-400 mb-1" data-id="bfwsa2by2" data-path="components/SentimentAnalysis.js">Topic</label>
            <select
              className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#00E5FF]"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)} data-id="snr1gpmot" data-path="components/SentimentAnalysis.js">

              <option value="all" data-id="oslpryu2c" data-path="components/SentimentAnalysis.js">All Topics</option>
              <option value="network" data-id="nikrzv0wv" data-path="components/SentimentAnalysis.js">Network Coverage</option>
              <option value="service" data-id="kqgp886gn" data-path="components/SentimentAnalysis.js">Customer Service</option>
              <option value="pricing" data-id="slid9hnx8" data-path="components/SentimentAnalysis.js">Pricing</option>
              <option value="app" data-id="ldvs3y7rx" data-path="components/SentimentAnalysis.js">App Performance</option>
              <option value="competition" data-id="mfsmjc788" data-path="components/SentimentAnalysis.js">Competition</option>
              <option value="promotions" data-id="j479v4tww" data-path="components/SentimentAnalysis.js">Promotions</option>
            </select>
          </div>
          
          <div className="ml-auto self-end" data-id="y18qjzir5" data-path="components/SentimentAnalysis.js">
            <button className="bg-[#252525] hover:bg-[#333] text-white px-4 py-2 rounded-lg" data-id="ude2key69" data-path="components/SentimentAnalysis.js">
              <i className="fas fa-download mr-2" data-id="w8eg54asr" data-path="components/SentimentAnalysis.js"></i> Export Report
            </button>
          </div>
        </div>
      </div>
      
      {/* Overall Sentiment Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8" data-id="286juo82f" data-path="components/SentimentAnalysis.js">
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="ihbs7kjy2" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-3" data-id="wbhgs51ek" data-path="components/SentimentAnalysis.js">Positive Sentiment</h3>
          <div className="flex items-center justify-between" data-id="2ejvlxksb" data-path="components/SentimentAnalysis.js">
            <div data-id="papp2l2ts" data-path="components/SentimentAnalysis.js">
              <div className="text-4xl font-bold text-green-500" data-id="rp4azx2w6" data-path="components/SentimentAnalysis.js">{sentimentData.overall.positive}%</div>
              <div className="mt-2 flex items-center" data-id="otxxgg98g" data-path="components/SentimentAnalysis.js">
                <i className={`fas ${getChangeIcon(sentimentData.change.positive)} mr-1 ${getChangeClass(sentimentData.change.positive)}`} data-id="fepgngk5z" data-path="components/SentimentAnalysis.js"></i>
                <span className={getChangeClass(sentimentData.change.positive)} data-id="hmhy6u31e" data-path="components/SentimentAnalysis.js">
                  {Math.abs(sentimentData.change.positive)}%
                </span>
                <span className="text-gray-400 ml-1" data-id="u8jfi753w" data-path="components/SentimentAnalysis.js">vs previous period</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-[#1E1E1E] border-8 border-green-500 flex items-center justify-center" data-id="u5d6090zk" data-path="components/SentimentAnalysis.js">
              <i className="far fa-smile text-green-500 text-xl" data-id="tvc3m61ss" data-path="components/SentimentAnalysis.js"></i>
            </div>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="djer4yarg" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-3" data-id="vsq7cjs8s" data-path="components/SentimentAnalysis.js">Neutral Sentiment</h3>
          <div className="flex items-center justify-between" data-id="uw8aukobz" data-path="components/SentimentAnalysis.js">
            <div data-id="2rfkz5r9n" data-path="components/SentimentAnalysis.js">
              <div className="text-4xl font-bold text-yellow-500" data-id="uvva2d5zh" data-path="components/SentimentAnalysis.js">{sentimentData.overall.neutral}%</div>
              <div className="mt-2 flex items-center" data-id="4lbdtulr4" data-path="components/SentimentAnalysis.js">
                <i className={`fas ${getChangeIcon(sentimentData.change.neutral)} mr-1 ${getChangeClass(sentimentData.change.neutral)}`} data-id="ry63e76t0" data-path="components/SentimentAnalysis.js"></i>
                <span className={getChangeClass(sentimentData.change.neutral)} data-id="fu0zqr15f" data-path="components/SentimentAnalysis.js">
                  {Math.abs(sentimentData.change.neutral)}%
                </span>
                <span className="text-gray-400 ml-1" data-id="yhb3wp9z2" data-path="components/SentimentAnalysis.js">vs previous period</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-[#1E1E1E] border-8 border-yellow-500 flex items-center justify-center" data-id="0c0dnufab" data-path="components/SentimentAnalysis.js">
              <i className="far fa-meh text-yellow-500 text-xl" data-id="stb43yqrj" data-path="components/SentimentAnalysis.js"></i>
            </div>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="9h3aw70kb" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-3" data-id="55g97opst" data-path="components/SentimentAnalysis.js">Negative Sentiment</h3>
          <div className="flex items-center justify-between" data-id="2f4e8pcha" data-path="components/SentimentAnalysis.js">
            <div data-id="5xdaigcgl" data-path="components/SentimentAnalysis.js">
              <div className="text-4xl font-bold text-red-500" data-id="p9egszokd" data-path="components/SentimentAnalysis.js">{sentimentData.overall.negative}%</div>
              <div className="mt-2 flex items-center" data-id="edunyiaeh" data-path="components/SentimentAnalysis.js">
                <i className={`fas ${getChangeIcon(sentimentData.change.negative * -1)} mr-1 ${getChangeClass(sentimentData.change.negative * -1)}`} data-id="d3gvnzjfu" data-path="components/SentimentAnalysis.js"></i>
                <span className={getChangeClass(sentimentData.change.negative * -1)} data-id="jew44n5uk" data-path="components/SentimentAnalysis.js">
                  {Math.abs(sentimentData.change.negative)}%
                </span>
                <span className="text-gray-400 ml-1" data-id="ahqqhajry" data-path="components/SentimentAnalysis.js">vs previous period</span>
              </div>
            </div>
            <div className="w-16 h-16 rounded-full bg-[#1E1E1E] border-8 border-red-500 flex items-center justify-center" data-id="qtbrqstm4" data-path="components/SentimentAnalysis.js">
              <i className="far fa-frown text-red-500 text-xl" data-id="r5nzq2rvg" data-path="components/SentimentAnalysis.js"></i>
            </div>
          </div>
        </div>
      </div>
      
      {/* Sentiment Trend Chart */}
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 mb-8" data-id="3vxymy3fn" data-path="components/SentimentAnalysis.js">
        <h3 className="text-lg font-medium text-white mb-4" data-id="akgn8vdcc" data-path="components/SentimentAnalysis.js">Sentiment Trend - {getTimeframeText()}</h3>
        <div className="h-80 bg-[#252525] rounded-lg border border-gray-700 p-6" data-id="scqxz5ox2" data-path="components/SentimentAnalysis.js">
          <div className="relative h-full w-full flex flex-col" data-id="o94oikayk" data-path="components/SentimentAnalysis.js">
            {/* Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none" data-id="grid-lines">
              {[0, 25, 50, 75, 100].map((level) => (
                <div key={level} className="w-full border-t border-gray-800 flex items-center" data-id={`grid-line-${level}`}>
                  <span className="text-[10px] text-gray-600 -ml-8 w-6 text-right">{level}%</span>
                </div>
              ))}
            </div>

            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" data-id="trend-svg">
              {/* Trend Lines */}
              {['positive', 'neutral', 'negative'].map((type) => {
                const color = type === 'positive' ? '#22c55e' : type === 'neutral' ? '#eab308' : '#ef4444';
                const points = sentimentTrend.map((d, i) => {
                  const x = (i / (sentimentTrend.length - 1)) * 100;
                  const y = 100 - d[type];
                  return `${x},${y}`;
                }).join(' ');

                return (
                  <React.Fragment key={type}>
                    <polyline
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points}
                      className="transition-all duration-500"
                      style={{ filter: 'drop-shadow(0 0 4px rgba(0,0,0,0.5))' }}
                    />
                    {sentimentTrend.map((d, i) => (
                      <circle
                        key={i}
                        cx={(i / (sentimentTrend.length - 1)) * 100}
                        cy={100 - d[type]}
                        r="1.5"
                        fill={color}
                        className="hover:r-3 cursor-pointer transition-all"
                      >
                        <title>{`${d.date}: ${d[type]}% ${type}`}</title>
                      </circle>
                    ))}
                  </React.Fragment>
                );
              })}
            </svg>

            {/* X-Axis Labels */}
            <div className="flex justify-between mt-4" data-id="x-axis-labels">
              {sentimentTrend.map((d, i) => (
                <span key={i} className="text-xs text-gray-500 transform -rotate-45 origin-top-left" data-id={`label-${i}`}>
                  {d.date}
                </span>
              ))}
            </div>
            
            {/* Legend */}
            <div className="absolute top-0 right-0 bg-[#1A1A1A]/80 p-2 rounded-lg border border-gray-700 flex flex-col space-y-2 z-10" data-id="huwci01mv" data-path="components/SentimentAnalysis.js">
              <div className="flex items-center" data-id="z72kfv0p1" data-path="components/SentimentAnalysis.js">
                <div className="w-3 h-1 bg-green-500 rounded-full mr-2" data-id="i306zv7ej" data-path="components/SentimentAnalysis.js"></div>
                <span className="text-xs text-gray-300" data-id="n1n2vo32m" data-path="components/SentimentAnalysis.js">Positive</span>
              </div>
              <div className="flex items-center" data-id="v4aacoda9" data-path="components/SentimentAnalysis.js">
                <div className="w-3 h-1 bg-yellow-500 rounded-full mr-2" data-id="qc1vjrxzx" data-path="components/SentimentAnalysis.js"></div>
                <span className="text-xs text-gray-300" data-id="p5lpb81xb" data-path="components/SentimentAnalysis.js">Neutral</span>
              </div>
              <div className="flex items-center" data-id="2x8afvmyw" data-path="components/SentimentAnalysis.js">
                <div className="w-3 h-1 bg-red-500 rounded-full mr-2" data-id="q52m8cen2" data-path="components/SentimentAnalysis.js"></div>
                <span className="text-xs text-gray-300" data-id="znb0mj1ia" data-path="components/SentimentAnalysis.js">Negative</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Topic Sentiment Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" data-id="bzub8zkps" data-path="components/SentimentAnalysis.js">
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="wb0rhc9uc" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-4" data-id="gmx5exnj2" data-path="components/SentimentAnalysis.js">Sentiment by Topic</h3>
          <div className="overflow-x-auto" data-id="gggbsbf3s" data-path="components/SentimentAnalysis.js">
            <table className="w-full" data-id="x9x2f2z8s" data-path="components/SentimentAnalysis.js">
              <thead data-id="munv5m578" data-path="components/SentimentAnalysis.js">
                <tr className="text-left border-b border-gray-700" data-id="3d95wt6vy" data-path="components/SentimentAnalysis.js">
                  <th className="pb-3 text-gray-400 font-medium" data-id="k1n3w34ai" data-path="components/SentimentAnalysis.js">Topic</th>
                  <th className="pb-3 text-gray-400 font-medium" data-id="gvpzat0st" data-path="components/SentimentAnalysis.js">Positive</th>
                  <th className="pb-3 text-gray-400 font-medium" data-id="hhg9e92ao" data-path="components/SentimentAnalysis.js">Neutral</th>
                  <th className="pb-3 text-gray-400 font-medium" data-id="ayb5ty18d" data-path="components/SentimentAnalysis.js">Negative</th>
                </tr>
              </thead>
              <tbody data-id="cehr4tvyw" data-path="components/SentimentAnalysis.js">
                {topicSentiment.map((topic, index) =>
                <tr key={index} className="border-b border-gray-700/50" data-id="wsx46j6sm" data-path="components/SentimentAnalysis.js">
                    <td className="py-3 text-white" data-id="bu63x8voi" data-path="components/SentimentAnalysis.js">{topic.topic}</td>
                    <td className="py-3" data-id="23j4jo7rn" data-path="components/SentimentAnalysis.js">
                      <div className="flex items-center" data-id="qjzxe0c11" data-path="components/SentimentAnalysis.js">
                        <div className="w-16 bg-gray-700 rounded-full h-2 mr-2" data-id="5aswtjn6f" data-path="components/SentimentAnalysis.js">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: `${topic.positive}%` }} data-id="yu8e8gf7a" data-path="components/SentimentAnalysis.js"></div>
                        </div>
                        <span className="text-green-500" data-id="q7377ysn2" data-path="components/SentimentAnalysis.js">{topic.positive}%</span>
                      </div>
                    </td>
                    <td className="py-3" data-id="5yqpdi6nw" data-path="components/SentimentAnalysis.js">
                      <div className="flex items-center" data-id="j8zp6nnrk" data-path="components/SentimentAnalysis.js">
                        <div className="w-16 bg-gray-700 rounded-full h-2 mr-2" data-id="alhwttpqp" data-path="components/SentimentAnalysis.js">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${topic.neutral}%` }} data-id="0sz2b1mrb" data-path="components/SentimentAnalysis.js"></div>
                        </div>
                        <span className="text-yellow-500" data-id="n7wefydbg" data-path="components/SentimentAnalysis.js">{topic.neutral}%</span>
                      </div>
                    </td>
                    <td className="py-3" data-id="crd021e4g" data-path="components/SentimentAnalysis.js">
                      <div className="flex items-center" data-id="z5uexbtij" data-path="components/SentimentAnalysis.js">
                        <div className="w-16 bg-gray-700 rounded-full h-2 mr-2" data-id="u7pjmmjus" data-path="components/SentimentAnalysis.js">
                          <div className="bg-red-500 h-2 rounded-full" style={{ width: `${topic.negative}%` }} data-id="gulok4b9n" data-path="components/SentimentAnalysis.js"></div>
                        </div>
                        <span className="text-red-500" data-id="o8d4rqz2r" data-path="components/SentimentAnalysis.js">{topic.negative}%</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="bkkuu0899" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-4" data-id="74vw99ncw" data-path="components/SentimentAnalysis.js">Sentiment by Media Source</h3>
          <div className="overflow-x-auto" data-id="qso3232b3" data-path="components/SentimentAnalysis.js">
            <table className="w-full" data-id="1nbntkh6o" data-path="components/SentimentAnalysis.js">
              <thead data-id="6rnx2pffw" data-path="components/SentimentAnalysis.js">
                <tr className="text-left border-b border-gray-700" data-id="3cashac7t" data-path="components/SentimentAnalysis.js">
                  <th className="pb-3 text-gray-400 font-medium" data-id="234xgmq2q" data-path="components/SentimentAnalysis.js">Source</th>
                  <th className="pb-3 text-gray-400 font-medium" data-id="s4uzov9yz" data-path="components/SentimentAnalysis.js">Volume</th>
                  <th className="pb-3 text-gray-400 font-medium" data-id="ld1hlcj1v" data-path="components/SentimentAnalysis.js">Sentiment</th>
                </tr>
              </thead>
              <tbody data-id="b96hoc4eo" data-path="components/SentimentAnalysis.js">
                {mediaSentiment.map((source, index) =>
                <tr key={index} className="border-b border-gray-700/50" data-id="rnca4czvc" data-path="components/SentimentAnalysis.js">
                    <td className="py-3 text-white" data-id="8u3zxarpv" data-path="components/SentimentAnalysis.js">{source.source}</td>
                    <td className="py-3 text-gray-300" data-id="qvygqtkpt" data-path="components/SentimentAnalysis.js">{source.volume} mentions</td>
                    <td className="py-3" data-id="n0jjqc6vt" data-path="components/SentimentAnalysis.js">
                      <div className="w-full bg-gray-700 rounded-full h-2" data-id="0p73umnx8" data-path="components/SentimentAnalysis.js">
                        <div className="flex h-2 rounded-full overflow-hidden" data-id="u1konow1y" data-path="components/SentimentAnalysis.js">
                          <div className="bg-green-500 h-full" style={{ width: `${source.positive}%` }} data-id="jghlzuvd8" data-path="components/SentimentAnalysis.js"></div>
                          <div className="bg-yellow-500 h-full" style={{ width: `${source.neutral}%` }} data-id="pcj79d3y0" data-path="components/SentimentAnalysis.js"></div>
                          <div className="bg-red-500 h-full" style={{ width: `${source.negative}%` }} data-id="geb5xiym2" data-path="components/SentimentAnalysis.js"></div>
                        </div>
                      </div>
                      <div className="flex justify-between mt-1 text-xs" data-id="quht1uf6y" data-path="components/SentimentAnalysis.js">
                        <span className="text-green-500" data-id="pz3fcewne" data-path="components/SentimentAnalysis.js">{source.positive}%</span>
                        <span className="text-yellow-500" data-id="bp10w99iq" data-path="components/SentimentAnalysis.js">{source.neutral}%</span>
                        <span className="text-red-500" data-id="ukq9enwvy" data-path="components/SentimentAnalysis.js">{source.negative}%</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Language Sentiment and Keywords */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" data-id="dczh1bf0e" data-path="components/SentimentAnalysis.js">
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="eaanjenjb" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-4" data-id="410k7behq" data-path="components/SentimentAnalysis.js">Sentiment by Language</h3>
          <div className="space-y-4" data-id="bezwzxtph" data-path="components/SentimentAnalysis.js">
            {sentimentByLanguage.map((lang, index) =>
            <div key={index} className="p-3 bg-[#252525] rounded-lg border border-gray-700" data-id="784ebrxrq" data-path="components/SentimentAnalysis.js">
                <div className="flex justify-between items-center mb-2" data-id="lf4b5v96c" data-path="components/SentimentAnalysis.js">
                  <span className="text-white font-medium" data-id="c8z96sxgw" data-path="components/SentimentAnalysis.js">{lang.language}</span>
                  <span className="text-gray-400 text-sm" data-id="ansybk93f" data-path="components/SentimentAnalysis.js">{lang.volume} mentions</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2" data-id="pfph1p52e" data-path="components/SentimentAnalysis.js">
                  <div className="flex h-2 rounded-full overflow-hidden" data-id="pgx65bu1r" data-path="components/SentimentAnalysis.js">
                    <div className="bg-green-500 h-full" style={{ width: `${lang.positive}%` }} data-id="06ufj5xbw" data-path="components/SentimentAnalysis.js"></div>
                    <div className="bg-yellow-500 h-full" style={{ width: `${lang.neutral}%` }} data-id="qdm7mkn8a" data-path="components/SentimentAnalysis.js"></div>
                    <div className="bg-red-500 h-full" style={{ width: `${lang.negative}%` }} data-id="g14h5oi3s" data-path="components/SentimentAnalysis.js"></div>
                  </div>
                </div>
                <div className="flex justify-between mt-1 text-xs" data-id="tc4el2b2p" data-path="components/SentimentAnalysis.js">
                  <span className="text-green-500" data-id="62cggxxkg" data-path="components/SentimentAnalysis.js">{lang.positive}% Positive</span>
                  <span className="text-yellow-500" data-id="1qx7khpmi" data-path="components/SentimentAnalysis.js">{lang.neutral}% Neutral</span>
                  <span className="text-red-500" data-id="fbulwvj1o" data-path="components/SentimentAnalysis.js">{lang.negative}% Negative</span>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="n4kl5bpx4" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white mb-4" data-id="w53n04cww" data-path="components/SentimentAnalysis.js">Top Keywords Analysis</h3>
          <div className="flex flex-wrap gap-2" data-id="r50r1etjv" data-path="components/SentimentAnalysis.js">
            {keywordAnalysis.map((keyword, index) =>
            <div
              key={index}
              className={`px-3 py-2 rounded-full text-sm ${
              keyword.sentiment === 'positive' ? 'bg-green-500/20 text-green-500' :
              keyword.sentiment === 'negative' ? 'bg-red-500/20 text-red-500' :
              'bg-yellow-500/20 text-yellow-500'}`
              }
              style={{ fontSize: `${Math.max(0.75, Math.min(1.5, 0.75 + keyword.count / 300))}rem` }} data-id="ulm1nmupp" data-path="components/SentimentAnalysis.js">

                {keyword.keyword} ({keyword.count})
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Prediction Space */}
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 mb-8" data-id="ffcsvbyjn" data-path="components/SentimentAnalysis.js">
        <div className="flex justify-between items-center mb-4" data-id="8lj75s957" data-path="components/SentimentAnalysis.js">
          <h3 className="text-lg font-medium text-white" data-id="3pph3pa9u" data-path="components/SentimentAnalysis.js">Sentiment Prediction Space</h3>
          <button
            onClick={() => setShowPrediction(!showPrediction)}
            className="bg-[#252525] hover:bg-[#333] text-white px-3 py-1 rounded-lg text-sm flex items-center" data-id="bt5zyw9fs" data-path="components/SentimentAnalysis.js">

            <i className={`fas fa-chevron-${showPrediction ? 'up' : 'down'} mr-2`} data-id="9igczeh7z" data-path="components/SentimentAnalysis.js"></i>
            {showPrediction ? 'Hide' : 'Show'}
          </button>
        </div>
        
        {showPrediction &&
        <div className="space-y-6" data-id="dfipfq1gx" data-path="components/SentimentAnalysis.js">
            {/* Model Selection */}
            <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="z7vmvh53g" data-path="components/SentimentAnalysis.js">
              <h4 className="text-white font-medium mb-3" data-id="4abnq505q" data-path="components/SentimentAnalysis.js">Connected Models</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3" data-id="4b2zonzwu" data-path="components/SentimentAnalysis.js">
                {connectedModels.map((model) =>
              <div
                key={model.id}
                className={`p-3 border rounded-lg flex justify-between items-center ${model.status === 'connected' ? 'border-green-500/50 bg-green-500/10' : 'border-gray-600 bg-[#2A2A2A]'}`} data-id="4ek774i8y" data-path="components/SentimentAnalysis.js">

                    <div data-id="9sqwo9yip" data-path="components/SentimentAnalysis.js">
                      <div className="text-white font-medium" data-id="1nn1uafs1" data-path="components/SentimentAnalysis.js">{model.name}</div>
                      <div className="text-gray-400 text-sm" data-id="5vujjnfjz" data-path="components/SentimentAnalysis.js">Accuracy: {model.accuracy}</div>
                    </div>
                    <div className="flex items-center" data-id="gqcuqyd81" data-path="components/SentimentAnalysis.js">
                      <button
                    onClick={() => model.status === 'connected' && setSelectedModel(model.id)}
                    className={`mr-2 px-2 py-1 rounded text-xs ${selectedModel === model.id ? 'bg-blue-500 text-white' : model.status === 'connected' ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
                    disabled={model.status !== 'connected'} data-id="4118nj8iy" data-path="components/SentimentAnalysis.js">

                        {selectedModel === model.id ? 'Selected' : 'Select'}
                      </button>
                      <button
                    onClick={() => toggleModelConnection(model.id)}
                    className={`px-2 py-1 rounded text-xs ${model.status === 'connected' ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'}`} data-id="7nir7ipt5" data-path="components/SentimentAnalysis.js">

                        {model.status === 'connected' ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  </div>
              )}
              </div>
            </div>
            
            {/* Prediction Input */}
            <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="c2x8fssp2" data-path="components/SentimentAnalysis.js">
              <h4 className="text-white font-medium mb-3" data-id="zloqlov51" data-path="components/SentimentAnalysis.js">Test Sentiment Analysis</h4>
              <div className="mb-3" data-id="jcdsck1fo" data-path="components/SentimentAnalysis.js">
                <textarea
                value={predictionInput}
                onChange={(e) => setPredictionInput(e.target.value)}
                placeholder="Enter text to analyze sentiment..."
                className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-[#00E5FF]"
                rows="4" data-id="talth5keh" data-path="components/SentimentAnalysis.js">
              </textarea>
              </div>
              <div className="flex justify-between items-center" data-id="4akk7302f" data-path="components/SentimentAnalysis.js">
                <div className="text-gray-400 text-sm" data-id="xuj5m0tq1" data-path="components/SentimentAnalysis.js">
                  Using: <span className="text-[#00E5FF]" data-id="een50rmw6" data-path="components/SentimentAnalysis.js">{connectedModels.find((m) => m.id === selectedModel)?.name || 'No model selected'}</span>
                </div>
                <button
                onClick={runPrediction}
                disabled={predictionLoading || !predictionInput.trim() || !connectedModels.find((m) => m.id === selectedModel)?.status === 'connected'}
                className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg ${predictionLoading || !predictionInput.trim() ? 'opacity-50 cursor-not-allowed' : ''}`} data-id="yy05chjmz" data-path="components/SentimentAnalysis.js">

                  {predictionLoading ?
                <>
                      <i className="fas fa-spinner fa-spin mr-2" data-id="c7osgn32l" data-path="components/SentimentAnalysis.js"></i>
                      Analyzing...
                    </> :
                'Analyze Sentiment'}
                </button>
              </div>
            </div>
            
            {/* Prediction Results */}
            {predictionResult &&
          <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="0tjjbf8sl" data-path="components/SentimentAnalysis.js">
                <h4 className="text-white font-medium mb-3" data-id="9ftxjxvmx" data-path="components/SentimentAnalysis.js">Analysis Results</h4>
                <div className="bg-[#1A1A1A] p-4 rounded-lg border border-gray-700" data-id="t6x92lp23" data-path="components/SentimentAnalysis.js">
                  <div className="flex justify-between mb-4" data-id="c17r7nzqn" data-path="components/SentimentAnalysis.js">
                    <div data-id="xbco0pe1c" data-path="components/SentimentAnalysis.js">
                      <div className="text-gray-400 text-sm" data-id="ygxmd8za3" data-path="components/SentimentAnalysis.js">Overall Sentiment</div>
                      <div className={`text-xl font-bold ${predictionResult.sentiment === 'positive' ? 'text-green-500' : predictionResult.sentiment === 'negative' ? 'text-red-500' : 'text-yellow-500'}`} data-id="ya7x2s9oj" data-path="components/SentimentAnalysis.js">
                        {predictionResult.sentiment.charAt(0).toUpperCase() + predictionResult.sentiment.slice(1)}
                      </div>
                    </div>
                    <div data-id="rsououj4a" data-path="components/SentimentAnalysis.js">
                      <div className="text-gray-400 text-sm" data-id="gcb3lk2ca" data-path="components/SentimentAnalysis.js">Confidence</div>
                      <div className="text-xl font-bold text-white" data-id="6gxqtdc3m" data-path="components/SentimentAnalysis.js">{Math.round(predictionResult.confidence * 100)}%</div>
                    </div>
                  </div>
                  
                  <div className="mb-4" data-id="jhx8zg1bv" data-path="components/SentimentAnalysis.js">
                    <div className="text-gray-400 text-sm mb-1" data-id="7q1gj84if" data-path="components/SentimentAnalysis.js">Sentiment Score</div>
                    <div className="w-full bg-gray-700 rounded-full h-2.5" data-id="jzqn3qkwl" data-path="components/SentimentAnalysis.js">
                      <div
                    className={`h-2.5 rounded-full ${predictionResult.score > 0.66 ? 'bg-green-500' : predictionResult.score < 0.33 ? 'bg-red-500' : 'bg-yellow-500'}`}
                    style={{ width: `${predictionResult.score * 100}%` }} data-id="55l2zxeuy" data-path="components/SentimentAnalysis.js">
                  </div>
                    </div>
                    <div className="flex justify-between mt-1 text-xs text-gray-400" data-id="ljx5tr2ti" data-path="components/SentimentAnalysis.js">
                      <span data-id="zncnd0fxg" data-path="components/SentimentAnalysis.js">Negative (0.0)</span>
                      <span data-id="wi3tohzub" data-path="components/SentimentAnalysis.js">Neutral (0.5)</span>
                      <span data-id="w3mytt374" data-path="components/SentimentAnalysis.js">Positive (1.0)</span>
                    </div>
                  </div>
                  
                  <div className="text-gray-400 text-sm" data-id="21grlirig" data-path="components/SentimentAnalysis.js">
                    <div data-id="c26r7oxcf" data-path="components/SentimentAnalysis.js">Model: <span className="text-white" data-id="7qal9y0gs" data-path="components/SentimentAnalysis.js">{predictionResult.model}</span></div>
                    <div data-id="58yg23wyq" data-path="components/SentimentAnalysis.js">Analyzed: <span className="text-white" data-id="j2dp0mra8" data-path="components/SentimentAnalysis.js">{new Date(predictionResult.timestamp).toLocaleString()}</span></div>
                  </div>
                </div>
              </div>
          }
          </div>
        }
      </div>
      
      {/* Sentiment Influencers */}
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="454yy62fh" data-path="components/SentimentAnalysis.js">
        <h3 className="text-lg font-medium text-white mb-4" data-id="3g9hjhorj" data-path="components/SentimentAnalysis.js">Top Sentiment Influencers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-id="86lpogt6s" data-path="components/SentimentAnalysis.js">
          <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="5qyy55jfk" data-path="components/SentimentAnalysis.js">
            <div className="flex items-center mb-3" data-id="mxfmarmg2" data-path="components/SentimentAnalysis.js">
              <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Influencer" className="w-12 h-12 rounded-full mr-3" data-id="7fva1c1eg" data-path="components/SentimentAnalysis.js" />
              <div data-id="3mg1rvms4" data-path="components/SentimentAnalysis.js">
                <div className="text-white font-medium" data-id="nu73r6k8x" data-path="components/SentimentAnalysis.js">Abebe Kebede</div>
                <div className="text-[#00E5FF] text-sm" data-id="2ea8neyzr" data-path="components/SentimentAnalysis.js">@AbebeTech</div>
              </div>
              <div className="ml-auto" data-id="qhuw32irp" data-path="components/SentimentAnalysis.js">
                <span className="bg-green-500/20 text-green-500 px-2 py-1 rounded-full text-xs" data-id="6fdmih1if" data-path="components/SentimentAnalysis.js">
                  <i className="far fa-smile mr-1" data-id="pcgazkdhi" data-path="components/SentimentAnalysis.js"></i> Positive
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm" data-id="u02gmk4ch" data-path="components/SentimentAnalysis.js">Tech journalist who frequently covers Safaricom Ethiopia's network expansion with positive sentiment.</p>
            <div className="mt-3 text-gray-400 text-xs" data-id="161bq88r8" data-path="components/SentimentAnalysis.js">
              Reach: 58,700 • Engagement: 3,240
            </div>
          </div>
          
          <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="dtlkpd3hg" data-path="components/SentimentAnalysis.js">
            <div className="flex items-center mb-3" data-id="imr7g5y0m" data-path="components/SentimentAnalysis.js">
              <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="Influencer" className="w-12 h-12 rounded-full mr-3" data-id="75rvynur5" data-path="components/SentimentAnalysis.js" />
              <div data-id="3ll4ra25y" data-path="components/SentimentAnalysis.js">
                <div className="text-white font-medium" data-id="p8tpkpi4x" data-path="components/SentimentAnalysis.js">Sara Mohammed</div>
                <div className="text-[#00E5FF] text-sm" data-id="jkeago2ab" data-path="components/SentimentAnalysis.js">@SaraDigital</div>
              </div>
              <div className="ml-auto" data-id="9mal32k57" data-path="components/SentimentAnalysis.js">
                <span className="bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full text-xs" data-id="xqgb0xi9j" data-path="components/SentimentAnalysis.js">
                  <i className="far fa-meh mr-1" data-id="e9oj82z5s" data-path="components/SentimentAnalysis.js"></i> Neutral
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm" data-id="8lnkz3shj" data-path="components/SentimentAnalysis.js">Popular business analyst who provides balanced coverage of telecom industry developments.</p>
            <div className="mt-3 text-gray-400 text-xs" data-id="gg7jon54a" data-path="components/SentimentAnalysis.js">
              Reach: 42,300 • Engagement: 2,860
            </div>
          </div>
          
          <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="qqq1u14y9" data-path="components/SentimentAnalysis.js">
            <div className="flex items-center mb-3" data-id="d6nkj8hhb" data-path="components/SentimentAnalysis.js">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Influencer" className="w-12 h-12 rounded-full mr-3" data-id="dkzi9n81o" data-path="components/SentimentAnalysis.js" />
              <div data-id="yrircbaa5" data-path="components/SentimentAnalysis.js">
                <div className="text-white font-medium" data-id="vvr5somfe" data-path="components/SentimentAnalysis.js">Dawit Haile</div>
                <div className="text-[#00E5FF] text-sm" data-id="sdstkexoc" data-path="components/SentimentAnalysis.js">@DawitConsumer</div>
              </div>
              <div className="ml-auto" data-id="fjrja1eog" data-path="components/SentimentAnalysis.js">
                <span className="bg-red-500/20 text-red-500 px-2 py-1 rounded-full text-xs" data-id="ncyt2dt60" data-path="components/SentimentAnalysis.js">
                  <i className="far fa-frown mr-1" data-id="tjhiy6tr9" data-path="components/SentimentAnalysis.js"></i> Negative
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm" data-id="00la5kmsu" data-path="components/SentimentAnalysis.js">Consumer rights advocate who frequently criticizes telecom pricing and service issues.</p>
            <div className="mt-3 text-gray-400 text-xs" data-id="6yru51ml5" data-path="components/SentimentAnalysis.js">
              Reach: 35,900 • Engagement: 4,120
            </div>
          </div>
        </div>
      </div>
    </div>);

}