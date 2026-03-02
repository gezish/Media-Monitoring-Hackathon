function AlertsSystem({ selectedLanguage }) {
  const [alertType, setAlertType] = React.useState('all');
  const [showCreateModal, setShowCreateModal] = React.useState(false);

  // Sample alerts data
  const [alerts, setAlerts] = React.useState([
  {
    id: 1,
    name: 'Network Outage Mentions',
    type: 'keyword',
    criteria: 'network AND (outage OR down OR issue)',
    threshold: 'immediate',
    channels: ['All'],
    status: 'active',
    notificationMethods: ['Email', 'SMS', 'Dashboard'],
    lastTriggered: '2023-06-12T08:45:00',
    severity: 'high'
  },
  {
    id: 2,
    name: 'Competitor Mentions',
    type: 'keyword',
    criteria: 'Ethio Telecom OR competition',
    threshold: '> 50 mentions in 1 hour',
    channels: ['Twitter', 'News'],
    status: 'active',
    notificationMethods: ['Email', 'Dashboard'],
    lastTriggered: '2023-06-10T15:30:00',
    severity: 'medium'
  },
  {
    id: 3,
    name: 'Negative Sentiment Spike',
    type: 'sentiment',
    criteria: 'sentiment:negative',
    threshold: '> 30% increase in 3 hours',
    channels: ['All'],
    status: 'active',
    notificationMethods: ['Email', 'SMS', 'Dashboard'],
    lastTriggered: '2023-06-08T12:15:00',
    severity: 'high'
  },
  {
    id: 4,
    name: 'New Service Mentions',
    type: 'keyword',
    criteria: 'new service OR launch OR feature',
    threshold: 'immediate',
    channels: ['News', 'TV', 'Radio'],
    status: 'inactive',
    notificationMethods: ['Email', 'Dashboard'],
    lastTriggered: 'Never',
    severity: 'low'
  },
  {
    id: 5,
    name: 'CEO Mentions',
    type: 'keyword',
    criteria: 'CEO name OR position',
    threshold: 'immediate',
    channels: ['All'],
    status: 'active',
    notificationMethods: ['Email', 'Dashboard'],
    lastTriggered: '2023-06-05T09:20:00',
    severity: 'medium'
  },
  {
    id: 6,
    name: 'Price Change Discussions',
    type: 'keyword',
    criteria: 'price AND (increase OR decrease OR change)',
    threshold: '> 20 mentions in 2 hours',
    channels: ['Social Media'],
    status: 'active',
    notificationMethods: ['Email', 'Dashboard'],
    lastTriggered: 'Never',
    severity: 'medium'
  }]
  );

  // Sample recent alert notifications
  const [recentNotifications, setRecentNotifications] = React.useState([
  {
    id: 1,
    alertName: 'Network Outage Mentions',
    triggerTime: '2023-06-12T08:45:00',
    source: 'Twitter',
    content: 'Multiple users reporting Safaricom network down in Addis Ababa central district #networkoutage',
    status: 'new'
  },
  {
    id: 2,
    alertName: 'Negative Sentiment Spike',
    triggerTime: '2023-06-08T12:15:00',
    source: 'Multiple Sources',
    content: 'Negative sentiment increased by 35% in the last 3 hours, primarily driven by customer service complaints',
    status: 'acknowledged'
  },
  {
    id: 3,
    alertName: 'Competitor Mentions',
    triggerTime: '2023-06-10T15:30:00',
    source: 'News Portal',
    content: 'Ethio Telecom announces new data packages with competitive pricing, direct comparison to Safaricom offerings',
    status: 'resolved'
  }]
  );

  const filteredAlerts = React.useMemo(() => {
    if (alertType === 'all') return alerts;
    return alerts.filter((alert) => alert.type === alertType);
  }, [alerts, alertType]);

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'high':return 'bg-red-500/20 text-red-500';
      case 'medium':return 'bg-yellow-500/20 text-yellow-500';
      case 'low':return 'bg-green-500/20 text-green-500';
      default:return 'bg-gray-500/20 text-gray-500';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'active':return 'bg-green-500/20 text-green-500';
      case 'inactive':return 'bg-gray-500/20 text-gray-500';
      default:return 'bg-gray-500/20 text-gray-500';
    }
  };

  const getNotificationStatusClass = (status) => {
    switch (status) {
      case 'new':return 'bg-blue-500/20 text-blue-500';
      case 'acknowledged':return 'bg-yellow-500/20 text-yellow-500';
      case 'resolved':return 'bg-green-500/20 text-green-500';
      default:return 'bg-gray-500/20 text-gray-500';
    }
  };

  const formatDate = (dateString) => {
    if (dateString === 'Never') return 'Never';

    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const toggleAlertStatus = (id) => {
    setAlerts(alerts.map((alert) => {
      if (alert.id === id) {
        return {
          ...alert,
          status: alert.status === 'active' ? 'inactive' : 'active'
        };
      }
      return alert;
    }));
  };

  const deleteAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  const markNotification = (id, status) => {
    setRecentNotifications(recentNotifications.map((notification) => {
      if (notification.id === id) {
        return {
          ...notification,
          status
        };
      }
      return notification;
    }));
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 bg-[#121212] min-h-screen" data-id="nekrqjo6y" data-path="components/AlertsSystem.js">
      <div className="mb-8 flex justify-between items-center" data-id="qngni8tju" data-path="components/AlertsSystem.js">
        <div data-id="mou6cak5e" data-path="components/AlertsSystem.js">
          <h1 className="text-3xl font-bold text-white" data-id="ihrtawznv" data-path="components/AlertsSystem.js">Alerts System</h1>
          <p className="text-gray-400 mt-1" data-id="5atoc7j5p" data-path="components/AlertsSystem.js">Set up and manage real-time media monitoring alerts</p>
        </div>
        <button
          className="gradient-btn px-4 py-2 rounded-lg flex items-center"
          onClick={() => setShowCreateModal(true)} data-id="et89lk7cy" data-path="components/AlertsSystem.js">

          <i className="fas fa-plus mr-2" data-id="53qyvfji4" data-path="components/AlertsSystem.js"></i> Create New Alert
        </button>
      </div>
      
      {/* Alert Types Filter */}
      <div className="flex flex-wrap gap-3 mb-6" data-id="588h8auw7" data-path="components/AlertsSystem.js">
        <button
          className={`px-4 py-2 rounded-lg ${alertType === 'all' ? 'bg-[#6200EA] text-white' : 'bg-[#252525] text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setAlertType('all')} data-id="tj42cfixy" data-path="components/AlertsSystem.js">

          All Alerts
        </button>
        <button
          className={`px-4 py-2 rounded-lg ${alertType === 'keyword' ? 'bg-[#6200EA] text-white' : 'bg-[#252525] text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setAlertType('keyword')} data-id="wiej0zuq4" data-path="components/AlertsSystem.js">

          Keyword Alerts
        </button>
        <button
          className={`px-4 py-2 rounded-lg ${alertType === 'sentiment' ? 'bg-[#6200EA] text-white' : 'bg-[#252525] text-gray-300 hover:bg-gray-700'}`}
          onClick={() => setAlertType('sentiment')} data-id="xdikgluq6" data-path="components/AlertsSystem.js">

          Sentiment Alerts
        </button>
      </div>
      
      {/* Alerts Table */}
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 mb-8 overflow-hidden" data-id="gfzgmbsh7" data-path="components/AlertsSystem.js">
        <div className="overflow-x-auto" data-id="n2gjydlhc" data-path="components/AlertsSystem.js">
          <table className="min-w-full divide-y divide-gray-800" data-id="0s4nhfazx" data-path="components/AlertsSystem.js">
            <thead className="bg-[#252525]" data-id="r9zc9klki" data-path="components/AlertsSystem.js">
              <tr data-id="1ru2o0e65" data-path="components/AlertsSystem.js">
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="zs11zlllf" data-path="components/AlertsSystem.js">
                  Alert Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="2x43tt5xk" data-path="components/AlertsSystem.js">
                  Criteria
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="mr7rxhm89" data-path="components/AlertsSystem.js">
                  Threshold
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="0vcl5xdb1" data-path="components/AlertsSystem.js">
                  Severity
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="ddqcr7iz7" data-path="components/AlertsSystem.js">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="mqv5r4ggk" data-path="components/AlertsSystem.js">
                  Last Triggered
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="4v3t4np34" data-path="components/AlertsSystem.js">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-[#1E1E1E] divide-y divide-gray-800" data-id="3a48rsdbn" data-path="components/AlertsSystem.js">
              {filteredAlerts.map((alert) =>
              <tr key={alert.id} className="hover:bg-[#252525]" data-id="20hu0jkmv" data-path="components/AlertsSystem.js">
                  <td className="px-6 py-4 whitespace-nowrap" data-id="c8qjhyw8j" data-path="components/AlertsSystem.js">
                    <div className="flex items-center" data-id="eu6kv9au8" data-path="components/AlertsSystem.js">
                      <div className="text-sm font-medium text-white" data-id="2si0c7zc5" data-path="components/AlertsSystem.js">{alert.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4" data-id="e9pwjjgsd" data-path="components/AlertsSystem.js">
                    <div className="text-sm text-gray-300" data-id="j1j41rcps" data-path="components/AlertsSystem.js">{alert.criteria}</div>
                    <div className="text-xs text-gray-400" data-id="cbanbihav" data-path="components/AlertsSystem.js">Channels: {alert.channels.join(', ')}</div>
                  </td>
                  <td className="px-6 py-4" data-id="myti2qdso" data-path="components/AlertsSystem.js">
                    <div className="text-sm text-gray-300" data-id="0iqbrubmc" data-path="components/AlertsSystem.js">{alert.threshold}</div>
                  </td>
                  <td className="px-6 py-4" data-id="w7ki8y3cs" data-path="components/AlertsSystem.js">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getSeverityClass(alert.severity)}`} data-id="e9uyoqgo9" data-path="components/AlertsSystem.js">
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4" data-id="gxp6t5i7w" data-path="components/AlertsSystem.js">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(alert.status)}`} data-id="g8gwf6xwi" data-path="components/AlertsSystem.js">
                      {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-300" data-id="ov1juu7hm" data-path="components/AlertsSystem.js">
                    {formatDate(alert.lastTriggered)}
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium" data-id="6b3tcr5k8" data-path="components/AlertsSystem.js">
                    <div className="flex justify-end space-x-2" data-id="zrne9rhku" data-path="components/AlertsSystem.js">
                      <button className="text-gray-400 hover:text-white p-1" data-id="zwzzg7ar1" data-path="components/AlertsSystem.js">
                        <i className="fas fa-edit" data-id="cveouihg1" data-path="components/AlertsSystem.js"></i>
                      </button>
                      <button
                      className={`${alert.status === 'active' ? 'text-green-500 hover:text-green-400' : 'text-gray-500 hover:text-gray-400'} p-1`}
                      onClick={() => toggleAlertStatus(alert.id)} data-id="ic0llfldh" data-path="components/AlertsSystem.js">

                        <i className={`fas ${alert.status === 'active' ? 'fa-toggle-on' : 'fa-toggle-off'}`} data-id="36l8v0vav" data-path="components/AlertsSystem.js"></i>
                      </button>
                      <button
                      className="text-red-500 hover:text-red-400 p-1"
                      onClick={() => deleteAlert(alert.id)} data-id="qoz0ww0fg" data-path="components/AlertsSystem.js">

                        <i className="fas fa-trash-alt" data-id="z691z9cf9" data-path="components/AlertsSystem.js"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Recent Notifications */}
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="ne6ufgmao" data-path="components/AlertsSystem.js">
        <h3 className="text-xl font-medium text-white mb-4" data-id="7btgwutdz" data-path="components/AlertsSystem.js">Recent Alert Notifications</h3>
        <div className="space-y-4" data-id="jz2lidcj0" data-path="components/AlertsSystem.js">
          {recentNotifications.map((notification) =>
          <div key={notification.id} className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="582k16x17" data-path="components/AlertsSystem.js">
              <div className="flex justify-between" data-id="4lnyo0pva" data-path="components/AlertsSystem.js">
                <div className="flex items-center space-x-2" data-id="s1nhl8lcs" data-path="components/AlertsSystem.js">
                  <i className="fas fa-bell text-[#FF0166]" data-id="ukysk9kwt" data-path="components/AlertsSystem.js"></i>
                  <span className="font-medium text-white" data-id="2ixnqg866" data-path="components/AlertsSystem.js">{notification.alertName}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${getNotificationStatusClass(notification.status)}`} data-id="ajpv5bvuk" data-path="components/AlertsSystem.js">
                  {notification.status.charAt(0).toUpperCase() + notification.status.slice(1)}
                </span>
              </div>
              <div className="mt-2 text-gray-300" data-id="p36edrfcb" data-path="components/AlertsSystem.js">{notification.content}</div>
              <div className="mt-3 flex justify-between items-center text-sm" data-id="gisi4szje" data-path="components/AlertsSystem.js">
                <div className="text-gray-400" data-id="rn5efwliu" data-path="components/AlertsSystem.js">
                  <span data-id="04im52tn2" data-path="components/AlertsSystem.js">Source: {notification.source}</span>
                  <span className="mx-2" data-id="vvb1vqime" data-path="components/AlertsSystem.js">•</span>
                  <span data-id="0rg9phe7u" data-path="components/AlertsSystem.js">{formatDate(notification.triggerTime)}</span>
                </div>
                <div className="flex space-x-2" data-id="rdh4q6jwf" data-path="components/AlertsSystem.js">
                  {notification.status === 'new' &&
                <button
                  className="px-3 py-1 bg-blue-500/20 text-blue-500 rounded-full text-xs"
                  onClick={() => markNotification(notification.id, 'acknowledged')} data-id="ys0scqmvl" data-path="components/AlertsSystem.js">

                      Acknowledge
                    </button>
                }
                  {notification.status === 'acknowledged' &&
                <button
                  className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs"
                  onClick={() => markNotification(notification.id, 'resolved')} data-id="zdw71r5fg" data-path="components/AlertsSystem.js">

                      Mark Resolved
                    </button>
                }
                  <button className="px-3 py-1 bg-gray-700 text-white rounded-full text-xs" data-id="n8o4beoer" data-path="components/AlertsSystem.js">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Create Alert Modal */}
      {showCreateModal &&
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-id="pkf1l1r0c" data-path="components/AlertsSystem.js">
          <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 w-full max-w-2xl" data-id="2w9m7olin" data-path="components/AlertsSystem.js">
            <div className="flex justify-between items-center mb-6" data-id="ghmmaelt1" data-path="components/AlertsSystem.js">
              <h3 className="text-xl font-medium text-white" data-id="9oer3xu0e" data-path="components/AlertsSystem.js">Create New Alert</h3>
              <button
              className="text-gray-400 hover:text-white"
              onClick={() => setShowCreateModal(false)} data-id="in09ddvco" data-path="components/AlertsSystem.js">

                <i className="fas fa-times" data-id="kb9z6vt2z" data-path="components/AlertsSystem.js"></i>
              </button>
            </div>
            
            <div className="space-y-4" data-id="2lfhz3u8x" data-path="components/AlertsSystem.js">
              <div data-id="hdg716i48" data-path="components/AlertsSystem.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="38029fzgz" data-path="components/AlertsSystem.js">Alert Name</label>
                <input
                type="text"
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter alert name..." data-id="7isui8u91" data-path="components/AlertsSystem.js" />

              </div>
              
              <div data-id="2kbbz7fhn" data-path="components/AlertsSystem.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="nrkuqhekd" data-path="components/AlertsSystem.js">Alert Type</label>
                <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="ysygjjcrg" data-path="components/AlertsSystem.js">
                  <option value="keyword" data-id="ex4yl9b0l" data-path="components/AlertsSystem.js">Keyword Alert</option>
                  <option value="sentiment" data-id="8kky6t7mx" data-path="components/AlertsSystem.js">Sentiment Alert</option>
                </select>
              </div>
              
              <div data-id="p2ji1s4mw" data-path="components/AlertsSystem.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="wyvjdaf4l" data-path="components/AlertsSystem.js">Alert Criteria</label>
                <textarea
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter keywords or criteria (e.g., 'network AND (outage OR down)')"
                rows="3" data-id="ztxz2svn0" data-path="components/AlertsSystem.js">
              </textarea>
                <p className="text-xs text-gray-500 mt-1" data-id="086hz2lpg" data-path="components/AlertsSystem.js">Use boolean operators (AND, OR, NOT) and parentheses for complex conditions</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-id="grp55e0w3" data-path="components/AlertsSystem.js">
                <div data-id="qfk42wpcr" data-path="components/AlertsSystem.js">
                  <label className="block text-sm text-gray-400 mb-1" data-id="id6lbxf2d" data-path="components/AlertsSystem.js">Threshold</label>
                  <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="hcxy5clh3" data-path="components/AlertsSystem.js">
                    <option value="immediate" data-id="jalj02bbf" data-path="components/AlertsSystem.js">Trigger Immediately</option>
                    <option value="count" data-id="l3hu1yeve" data-path="components/AlertsSystem.js">Based on Mention Count</option>
                    <option value="percentage" data-id="u2kq6uk7k" data-path="components/AlertsSystem.js">Based on Percentage Change</option>
                  </select>
                </div>
                
                <div data-id="keg7qc90j" data-path="components/AlertsSystem.js">
                  <label className="block text-sm text-gray-400 mb-1" data-id="yfbyayffi" data-path="components/AlertsSystem.js">Severity</label>
                  <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="1bhmi2d5y" data-path="components/AlertsSystem.js">
                    <option value="low" data-id="3oat61pch" data-path="components/AlertsSystem.js">Low</option>
                    <option value="medium" data-id="1dguxh83s" data-path="components/AlertsSystem.js">Medium</option>
                    <option value="high" data-id="bcg238c8r" data-path="components/AlertsSystem.js">High</option>
                  </select>
                </div>
              </div>
              
              <div data-id="mrf5jacgo" data-path="components/AlertsSystem.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="anuddg2de" data-path="components/AlertsSystem.js">Media Channels</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-1" data-id="to08doc06" data-path="components/AlertsSystem.js">
                  <label className="flex items-center space-x-2" data-id="g39aauwqz" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="obwuygiyr" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="x4oe7my0c" data-path="components/AlertsSystem.js">Social Media</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="b4bxzey1y" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="aiyyjele6" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="kvpqptc2k" data-path="components/AlertsSystem.js">News Portals</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="pr8113per" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="74mbx8gne" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="w4q1owzmx" data-path="components/AlertsSystem.js">TV</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="xjy2qezu2" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="736y9macr" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="40qeiel9e" data-path="components/AlertsSystem.js">Radio</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="pp6wwcder" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="v0ygkx1em" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="zqkh4odxm" data-path="components/AlertsSystem.js">Blogs</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="7tqbmpsqs" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="s0ai25vy9" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="c579000jp" data-path="components/AlertsSystem.js">Forums</span>
                  </label>
                </div>
              </div>
              
              <div data-id="f41b88kgf" data-path="components/AlertsSystem.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="44d33bt3n" data-path="components/AlertsSystem.js">Notification Methods</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-1" data-id="08vn9t6de" data-path="components/AlertsSystem.js">
                  <label className="flex items-center space-x-2" data-id="m6y7ckhlh" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="a3in4wfwe" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="yio1a2eid" data-path="components/AlertsSystem.js">Dashboard</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="n4mtwi1el" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="5hcfyjg93" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="vmqum3s4d" data-path="components/AlertsSystem.js">Email</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="32309zs88" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="8x1z1wm55" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="6jh5t120c" data-path="components/AlertsSystem.js">SMS</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="9qdymz1vj" data-path="components/AlertsSystem.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="scr4shid0" data-path="components/AlertsSystem.js" />
                    <span className="text-gray-300" data-id="s99xu1wxd" data-path="components/AlertsSystem.js">Webhook</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6" data-id="ocnxkwfpe" data-path="components/AlertsSystem.js">
              <button
              className="px-4 py-2 border border-gray-700 text-white rounded-lg hover:bg-[#252525]"
              onClick={() => setShowCreateModal(false)} data-id="7pbofrio4" data-path="components/AlertsSystem.js">

                Cancel
              </button>
              <button
              className="px-4 py-2 gradient-btn rounded-lg text-white"
              onClick={() => setShowCreateModal(false)} data-id="jwlo3ey61" data-path="components/AlertsSystem.js">

                Create Alert
              </button>
            </div>
          </div>
        </div>
      }
    </div>);

}