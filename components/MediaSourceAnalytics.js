// This component provides detailed analytics for media sources
function MediaSourceAnalytics({ sourceData, onClose }) {
  const [analyticsData, setAnalyticsData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [timeRange, setTimeRange] = React.useState('30days');
  const [activeTab, setActiveTab] = React.useState('reach');

  const reachChartRef = React.useRef(null);
  const engagementChartRef = React.useRef(null);
  const sentimentChartRef = React.useRef(null);
  const deviceChartRef = React.useRef(null);

  // Sample data generation for demonstration purposes - in a real app, this would come from an API
  React.useEffect(() => {
    const generateAnalyticsData = () => {
      // Simulate API delay
      setLoading(true);

      setTimeout(() => {
        try {
          // Generate dates for the selected time range
          const dates = [];
          const reachData = [];
          const engagementData = [];
          const now = new Date();

          let days = 30;
          switch (timeRange) {
            case '7days':days = 7;break;
            case '30days':days = 30;break;
            case '90days':days = 90;break;
            default:days = 30;
          }

          // Generate sample data points
          for (let i = days; i >= 0; i--) {
            const date = new Date();
            date.setDate(now.getDate() - i);
            dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));

            // Generate random data with some realistic patterns
            const baseReach = sourceData.source_type === 'Social Media' ? 1500 :
            sourceData.source_type === 'News Website' ? 5000 :
            sourceData.source_type === 'TV Channel' ? 25000 : 2000;

            const reach = Math.floor(baseReach + Math.random() * baseReach * 0.5);
            reachData.push(reach);

            // Engagement is usually a percentage of reach
            const engagement = Math.floor(reach * (0.05 + Math.random() * 0.15));
            engagementData.push(engagement);
          }

          // Sentiment distribution
          const sentimentData = {
            positive: 20 + Math.floor(Math.random() * 40), // between 20-60%
            neutral: 20 + Math.floor(Math.random() * 30), // between 20-50%
            negative: 0 // calculated as remainder
          };
          sentimentData.negative = 100 - sentimentData.positive - sentimentData.neutral;

          // Device distribution
          const deviceData = {
            mobile: 40 + Math.floor(Math.random() * 30), // between 40-70%
            desktop: 20 + Math.floor(Math.random() * 30), // between 20-50%
            tablet: 0 // calculated as remainder
          };
          deviceData.tablet = 100 - deviceData.mobile - deviceData.desktop;

          // Generate summary metrics
          const totalReach = reachData.reduce((sum, value) => sum + value, 0);
          const totalEngagement = engagementData.reduce((sum, value) => sum + value, 0);
          const engagementRate = (totalEngagement / totalReach * 100).toFixed(2);

          // Previous period for comparison (simple random difference for demo)
          const reachChange = -10 + Math.floor(Math.random() * 40); // between -10% and +30%
          const engagementChange = -15 + Math.floor(Math.random() * 45); // between -15% and +30%

          setAnalyticsData({
            dates,
            reachData,
            engagementData,
            sentimentData,
            deviceData,
            summary: {
              totalReach,
              totalEngagement,
              engagementRate,
              reachChange,
              engagementChange,
              postCount: Math.floor(10 + Math.random() * 90) // between 10-100 posts
            }
          });

          setLoading(false);
        } catch (err) {
          console.error('Error generating analytics data:', err);
          setError('Failed to load analytics data');
          setLoading(false);
        }
      }, 1000);
    };

    if (sourceData) {
      generateAnalyticsData();
    }
  }, [sourceData, timeRange]);

  // Initialize and update charts when data changes
  React.useEffect(() => {
    if (!analyticsData || loading) return;

    const createOrUpdateChart = (chartRef, type, labels, data, label, backgroundColor, borderColor) => {
      if (chartRef.current && chartRef.current.chart) {
        chartRef.current.chart.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      chartRef.current.chart = new Chart(ctx, {
        type,
        data: {
          labels,
          datasets: [{
            label,
            data,
            backgroundColor,
            borderColor,
            borderWidth: 1,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: type === 'pie',
              position: 'bottom',
              labels: {
                color: '#d1d5db' // text-gray-300
              }
            },
            tooltip: {
              mode: 'index',
              intersect: false,
              backgroundColor: '#1e1e1e',
              titleColor: '#f9fafb',
              bodyColor: '#d1d5db',
              borderColor: '#374151',
              borderWidth: 1
            }
          },
          scales: type !== 'pie' ? {
            x: {
              grid: {
                color: '#374151', // gray-700
                borderColor: '#374151'
              },
              ticks: {
                color: '#9ca3af' // gray-400
              }
            },
            y: {
              grid: {
                color: '#374151',
                borderColor: '#374151'
              },
              ticks: {
                color: '#9ca3af'
              },
              beginAtZero: true
            }
          } : undefined
        }
      });
    };

    // Create/update reach chart
    createOrUpdateChart(
      reachChartRef,
      'line',
      analyticsData.dates,
      analyticsData.reachData,
      'Reach',
      'rgba(0, 229, 255, 0.2)',
      'rgba(0, 229, 255, 1)'
    );

    // Create/update engagement chart
    createOrUpdateChart(
      engagementChartRef,
      'line',
      analyticsData.dates,
      analyticsData.engagementData,
      'Engagement',
      'rgba(98, 0, 234, 0.2)',
      'rgba(98, 0, 234, 1)'
    );

    // Create/update sentiment chart
    createOrUpdateChart(
      sentimentChartRef,
      'pie',
      ['Positive', 'Neutral', 'Negative'],
      [analyticsData.sentimentData.positive, analyticsData.sentimentData.neutral, analyticsData.sentimentData.negative],
      'Sentiment Distribution',
      ['rgba(34, 197, 94, 0.7)', 'rgba(234, 179, 8, 0.7)', 'rgba(239, 68, 68, 0.7)'],
      ['rgba(34, 197, 94, 1)', 'rgba(234, 179, 8, 1)', 'rgba(239, 68, 68, 1)']
    );

    // Create/update device chart
    createOrUpdateChart(
      deviceChartRef,
      'pie',
      ['Mobile', 'Desktop', 'Tablet'],
      [analyticsData.deviceData.mobile, analyticsData.deviceData.desktop, analyticsData.deviceData.tablet],
      'Device Distribution',
      ['rgba(99, 102, 241, 0.7)', 'rgba(20, 184, 166, 0.7)', 'rgba(244, 114, 182, 0.7)'],
      ['rgba(99, 102, 241, 1)', 'rgba(20, 184, 166, 1)', 'rgba(244, 114, 182, 1)']
    );

    return () => {
      // Cleanup charts on unmount
      if (reachChartRef.current && reachChartRef.current.chart) {
        reachChartRef.current.chart.destroy();
      }
      if (engagementChartRef.current && engagementChartRef.current.chart) {
        engagementChartRef.current.chart.destroy();
      }
      if (sentimentChartRef.current && sentimentChartRef.current.chart) {
        sentimentChartRef.current.chart.destroy();
      }
      if (deviceChartRef.current && deviceChartRef.current.chart) {
        deviceChartRef.current.chart.destroy();
      }
    };
  }, [analyticsData, loading]);

  if (!sourceData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" data-id="2p4ukkk7a" data-path="components/MediaSourceAnalytics.js">
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-700 w-full max-w-5xl max-h-[90vh] overflow-auto mx-4" data-id="cw12obkca" data-path="components/MediaSourceAnalytics.js">
        {/* Header with close button */}
        <div className="p-4 sm:p-6 border-b border-gray-700 sticky top-0 bg-[#1E1E1E] z-10 flex justify-between items-center" data-id="5nzu9f830" data-path="components/MediaSourceAnalytics.js">
          <div data-id="sqdmj33wm" data-path="components/MediaSourceAnalytics.js">
            <h2 className="text-2xl font-bold text-white flex items-center" data-id="2i8nar3jw" data-path="components/MediaSourceAnalytics.js">
              <i className="fas fa-chart-line mr-2 text-[#00E5FF]" data-id="190bra1tc" data-path="components/MediaSourceAnalytics.js"></i>
              Analytics for {sourceData.name}
            </h2>
            <p className="text-gray-400 mt-1" data-id="mhyrusqqr" data-path="components/MediaSourceAnalytics.js">{sourceData.source_type}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-[#252525]" data-id="rejrqf7f9" data-path="components/MediaSourceAnalytics.js">

            <i className="fas fa-times text-xl" data-id="nb6uv2geb" data-path="components/MediaSourceAnalytics.js"></i>
          </button>
        </div>
        
        {/* Body content */}
        <div className="p-4 sm:p-6" data-id="xune94of0" data-path="components/MediaSourceAnalytics.js">
          {loading ?
          <div className="flex justify-center items-center py-20" data-id="e5ylv3iij" data-path="components/MediaSourceAnalytics.js">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00E5FF]" data-id="ioo09p74m" data-path="components/MediaSourceAnalytics.js"></div>
            </div> :
          error ?
          <div className="p-4 bg-red-900/30 border border-red-500 rounded-lg text-red-200" data-id="wlcfbfzcm" data-path="components/MediaSourceAnalytics.js">
              <i className="fas fa-exclamation-circle mr-2" data-id="u05c84qfu" data-path="components/MediaSourceAnalytics.js"></i>
              {error}
            </div> :

          <>
              {/* Time Range Selector */}
              <div className="mb-6 flex justify-end" data-id="hd6lb03qv" data-path="components/MediaSourceAnalytics.js">
                <div className="inline-flex rounded-md shadow-sm" data-id="uf5nij091" data-path="components/MediaSourceAnalytics.js">
                  <button
                  onClick={() => setTimeRange('7days')}
                  className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                  timeRange === '7days' ?
                  'bg-[#00E5FF] text-[#121212]' :
                  'bg-[#252525] text-gray-300 hover:bg-gray-700'}`
                  } data-id="c0ros782g" data-path="components/MediaSourceAnalytics.js">

                    7 Days
                  </button>
                  <button
                  onClick={() => setTimeRange('30days')}
                  className={`px-4 py-2 text-sm font-medium ${
                  timeRange === '30days' ?
                  'bg-[#00E5FF] text-[#121212]' :
                  'bg-[#252525] text-gray-300 hover:bg-gray-700'}`
                  } data-id="m6b24d69t" data-path="components/MediaSourceAnalytics.js">

                    30 Days
                  </button>
                  <button
                  onClick={() => setTimeRange('90days')}
                  className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                  timeRange === '90days' ?
                  'bg-[#00E5FF] text-[#121212]' :
                  'bg-[#252525] text-gray-300 hover:bg-gray-700'}`
                  } data-id="tx0apro1t" data-path="components/MediaSourceAnalytics.js">

                    90 Days
                  </button>
                </div>
              </div>
              
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6" data-id="mxkd4vvxt" data-path="components/MediaSourceAnalytics.js">
                <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="ptgys90af" data-path="components/MediaSourceAnalytics.js">
                  <div className="flex justify-between items-start" data-id="ggd95o87a" data-path="components/MediaSourceAnalytics.js">
                    <div data-id="1lblqwjix" data-path="components/MediaSourceAnalytics.js">
                      <p className="text-gray-400 text-sm" data-id="1k627036y" data-path="components/MediaSourceAnalytics.js">Total Reach</p>
                      <h3 className="text-2xl font-bold text-white mt-1" data-id="ztojrhjm9" data-path="components/MediaSourceAnalytics.js">{analyticsData.summary.totalReach.toLocaleString()}</h3>
                    </div>
                    <div className={`flex items-center ${analyticsData.summary.reachChange >= 0 ? 'text-green-500' : 'text-red-500'}`} data-id="m6l5edv3s" data-path="components/MediaSourceAnalytics.js">
                      <i className={`fas ${analyticsData.summary.reachChange >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'} mr-1`} data-id="40jls97px" data-path="components/MediaSourceAnalytics.js"></i>
                      <span data-id="a0b8flded" data-path="components/MediaSourceAnalytics.js">{Math.abs(analyticsData.summary.reachChange)}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2" data-id="gvdh91en9" data-path="components/MediaSourceAnalytics.js">vs previous period</p>
                </div>
                
                <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="3j51h5z52" data-path="components/MediaSourceAnalytics.js">
                  <div className="flex justify-between items-start" data-id="zzxq0r2sv" data-path="components/MediaSourceAnalytics.js">
                    <div data-id="6j2wdp8kb" data-path="components/MediaSourceAnalytics.js">
                      <p className="text-gray-400 text-sm" data-id="0isf0x87i" data-path="components/MediaSourceAnalytics.js">Total Engagement</p>
                      <h3 className="text-2xl font-bold text-white mt-1" data-id="nh3dsyrw3" data-path="components/MediaSourceAnalytics.js">{analyticsData.summary.totalEngagement.toLocaleString()}</h3>
                    </div>
                    <div className={`flex items-center ${analyticsData.summary.engagementChange >= 0 ? 'text-green-500' : 'text-red-500'}`} data-id="kao0a092l" data-path="components/MediaSourceAnalytics.js">
                      <i className={`fas ${analyticsData.summary.engagementChange >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'} mr-1`} data-id="wvvtw3jum" data-path="components/MediaSourceAnalytics.js"></i>
                      <span data-id="mi076erp2" data-path="components/MediaSourceAnalytics.js">{Math.abs(analyticsData.summary.engagementChange)}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2" data-id="tbklh9i7z" data-path="components/MediaSourceAnalytics.js">vs previous period</p>
                </div>
                
                <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="8unh8sjuf" data-path="components/MediaSourceAnalytics.js">
                  <div className="flex justify-between items-start" data-id="92x47dcaw" data-path="components/MediaSourceAnalytics.js">
                    <div data-id="of1rhv7u5" data-path="components/MediaSourceAnalytics.js">
                      <p className="text-gray-400 text-sm" data-id="6r9150va1" data-path="components/MediaSourceAnalytics.js">Engagement Rate</p>
                      <h3 className="text-2xl font-bold text-white mt-1" data-id="kxtvi2aid" data-path="components/MediaSourceAnalytics.js">{analyticsData.summary.engagementRate}%</h3>
                    </div>
                    <div className="text-[#00E5FF]" data-id="9vn7163cq" data-path="components/MediaSourceAnalytics.js">
                      <i className="fas fa-percentage" data-id="nlt09yzz0" data-path="components/MediaSourceAnalytics.js"></i>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2" data-id="f37bbnutp" data-path="components/MediaSourceAnalytics.js">interactions per impression</p>
                </div>
                
                <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="nprzo377z" data-path="components/MediaSourceAnalytics.js">
                  <div className="flex justify-between items-start" data-id="q1cefswz6" data-path="components/MediaSourceAnalytics.js">
                    <div data-id="af95laj9q" data-path="components/MediaSourceAnalytics.js">
                      <p className="text-gray-400 text-sm" data-id="y0e4qc5dv" data-path="components/MediaSourceAnalytics.js">Post Count</p>
                      <h3 className="text-2xl font-bold text-white mt-1" data-id="8lz9t801t" data-path="components/MediaSourceAnalytics.js">{analyticsData.summary.postCount}</h3>
                    </div>
                    <div className="text-[#6200EA]" data-id="54or57q2f" data-path="components/MediaSourceAnalytics.js">
                      <i className="fas fa-file-alt" data-id="rho5stzd7" data-path="components/MediaSourceAnalytics.js"></i>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2" data-id="42kh1ggjq" data-path="components/MediaSourceAnalytics.js">total content pieces</p>
                </div>
              </div>
              
              {/* Chart Tabs */}
              <div className="border-b border-gray-700 mb-6" data-id="4rvhfku91" data-path="components/MediaSourceAnalytics.js">
                <nav className="flex space-x-4" data-id="fqvthtmar" data-path="components/MediaSourceAnalytics.js">
                  <button
                  onClick={() => setActiveTab('reach')}
                  className={`pb-2 px-1 font-medium ${activeTab === 'reach' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`} data-id="i3kuzrv9u" data-path="components/MediaSourceAnalytics.js">

                    Reach
                  </button>
                  <button
                  onClick={() => setActiveTab('engagement')}
                  className={`pb-2 px-1 font-medium ${activeTab === 'engagement' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`} data-id="poid93wxm" data-path="components/MediaSourceAnalytics.js">

                    Engagement
                  </button>
                  <button
                  onClick={() => setActiveTab('demographics')}
                  className={`pb-2 px-1 font-medium ${activeTab === 'demographics' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`} data-id="o26kuhd99" data-path="components/MediaSourceAnalytics.js">

                    Demographics
                  </button>
                </nav>
              </div>
              
              {/* Chart Display Area */}
              {activeTab === 'reach' &&
            <>
                  <h3 className="text-lg font-semibold text-white mb-4" data-id="l691ign16" data-path="components/MediaSourceAnalytics.js">Reach Trends</h3>
                  <div className="bg-[#252525] p-4 rounded-lg border border-gray-700 mb-6" data-id="d1o7t5o5v" data-path="components/MediaSourceAnalytics.js">
                    <div className="h-64" data-id="afol1ohi9" data-path="components/MediaSourceAnalytics.js">
                      <canvas ref={reachChartRef} data-id="euysob8fw" data-path="components/MediaSourceAnalytics.js"></canvas>
                    </div>
                  </div>
                </>
            }
              
              {activeTab === 'engagement' &&
            <>
                  <h3 className="text-lg font-semibold text-white mb-4" data-id="tfjaccsur" data-path="components/MediaSourceAnalytics.js">Engagement Trends</h3>
                  <div className="bg-[#252525] p-4 rounded-lg border border-gray-700 mb-6" data-id="oa19m8s8u" data-path="components/MediaSourceAnalytics.js">
                    <div className="h-64" data-id="o90u347un" data-path="components/MediaSourceAnalytics.js">
                      <canvas ref={engagementChartRef} data-id="e985vlcdy" data-path="components/MediaSourceAnalytics.js"></canvas>
                    </div>
                  </div>
                </>
            }
              
              {activeTab === 'demographics' &&
            <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" data-id="57aod1xo1" data-path="components/MediaSourceAnalytics.js">
                    <div data-id="wy17lcx0b" data-path="components/MediaSourceAnalytics.js">
                      <h3 className="text-lg font-semibold text-white mb-4" data-id="ivfee8muh" data-path="components/MediaSourceAnalytics.js">Sentiment Distribution</h3>
                      <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="fub4nqul1" data-path="components/MediaSourceAnalytics.js">
                        <div className="h-64" data-id="lcfcb13hk" data-path="components/MediaSourceAnalytics.js">
                          <canvas ref={sentimentChartRef} data-id="5isvcelv0" data-path="components/MediaSourceAnalytics.js"></canvas>
                        </div>
                      </div>
                    </div>
                    
                    <div data-id="kkabxbltt" data-path="components/MediaSourceAnalytics.js">
                      <h3 className="text-lg font-semibold text-white mb-4" data-id="8qwl0iuzb" data-path="components/MediaSourceAnalytics.js">Device Distribution</h3>
                      <div className="bg-[#252525] p-4 rounded-lg border border-gray-700" data-id="l5bkw2xr2" data-path="components/MediaSourceAnalytics.js">
                        <div className="h-64" data-id="76bawmfwb" data-path="components/MediaSourceAnalytics.js">
                          <canvas ref={deviceChartRef} data-id="4rmqzdp70" data-path="components/MediaSourceAnalytics.js"></canvas>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
            }
              
              {/* Content Analysis Section */}
              <div className="mt-8" data-id="3o20u54wg" data-path="components/MediaSourceAnalytics.js">
                <h3 className="text-lg font-semibold text-white mb-4" data-id="lllzs6m0d" data-path="components/MediaSourceAnalytics.js">Top Performing Content</h3>
                <div className="overflow-x-auto" data-id="9wasrnvqj" data-path="components/MediaSourceAnalytics.js">
                  <table className="min-w-full bg-[#252525] border border-gray-700 rounded-lg" data-id="3xie04jz1" data-path="components/MediaSourceAnalytics.js">
                    <thead data-id="0z4s0xkw6" data-path="components/MediaSourceAnalytics.js">
                      <tr className="bg-gray-800" data-id="3tbbbjzc3" data-path="components/MediaSourceAnalytics.js">
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="jap1denqs" data-path="components/MediaSourceAnalytics.js">Content</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="tnsgvchst" data-path="components/MediaSourceAnalytics.js">Type</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="5yb8ye310" data-path="components/MediaSourceAnalytics.js">Reach</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="96u4xtbb9" data-path="components/MediaSourceAnalytics.js">Engagement</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-300" data-id="jbeuoipdw" data-path="components/MediaSourceAnalytics.js">Sentiment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700" data-id="zsrrh514n" data-path="components/MediaSourceAnalytics.js">
                      {/* Generate some sample rows */}
                      {[...Array(5)].map((_, i) => {
                      const reach = 1000 + Math.floor(Math.random() * 9000);
                      const engagement = Math.floor(reach * (0.05 + Math.random() * 0.15));
                      const engagementRate = (engagement / reach * 100).toFixed(1);
                      const sentiments = ['positive', 'neutral', 'negative'];
                      const sentiment = sentiments[Math.floor(Math.random() * 3)];

                      return (
                        <tr key={i} className="hover:bg-gray-800" data-id="o9z4vxhm6" data-path="components/MediaSourceAnalytics.js">
                            <td className="py-3 px-4 text-sm text-white" data-id="op25d14l4" data-path="components/MediaSourceAnalytics.js">
                              {i === 0 ? "Announcing our new feature launch" :
                            i === 1 ? "Customer success story: How Company X achieved 200% ROI" :
                            i === 2 ? "Industry insights: Top trends for 2023" :
                            i === 3 ? "Product tutorial: Getting started in 3 easy steps" :
                            "Join our upcoming webinar on best practices"}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-300" data-id="o1g0s0m9e" data-path="components/MediaSourceAnalytics.js">
                              {i % 3 === 0 ? "Post" : i % 3 === 1 ? "Video" : "Article"}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-300" data-id="qglg6ipax" data-path="components/MediaSourceAnalytics.js">{reach.toLocaleString()}</td>
                            <td className="py-3 px-4 text-sm" data-id="bjn2eo946" data-path="components/MediaSourceAnalytics.js">
                              <div className="text-gray-300" data-id="ftfb9oh15" data-path="components/MediaSourceAnalytics.js">{engagement.toLocaleString()}</div>
                              <div className="text-xs text-gray-400" data-id="ra8bftyie" data-path="components/MediaSourceAnalytics.js">{engagementRate}% rate</div>
                            </td>
                            <td className="py-3 px-4" data-id="4b3tvuzuw" data-path="components/MediaSourceAnalytics.js">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                ${sentiment === 'positive' ? 'bg-green-900/30 text-green-400' :
                            sentiment === 'negative' ? 'bg-red-900/30 text-red-400' :
                            'bg-yellow-900/30 text-yellow-400'}`} data-id="znvgp8jwv" data-path="components/MediaSourceAnalytics.js">
                                <i className={`far fa-${
                              sentiment === 'positive' ? 'smile' :
                              sentiment === 'negative' ? 'frown' : 'meh'} mr-1.5`
                              } data-id="g141ane64" data-path="components/MediaSourceAnalytics.js"></i>
                                {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
                              </span>
                            </td>
                          </tr>);

                    })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          }
        </div>
      </div>
    </div>);

}