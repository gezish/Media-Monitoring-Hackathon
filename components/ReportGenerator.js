function ReportGenerator({ selectedLanguage }) {
  const [activeTab, setActiveTab] = React.useState('templates');
  const [selectedTemplate, setSelectedTemplate] = React.useState(null);
  const [showScheduleModal, setShowScheduleModal] = React.useState(false);

  // Sample report templates
  const reportTemplates = [
  {
    id: 1,
    name: 'Daily Media Overview',
    description: 'A comprehensive daily summary of all media mentions, sentiment analysis, and key trends.',
    type: 'daily',
    sections: ['Media Mentions', 'Sentiment Analysis', 'Top Stories', 'Trend Analysis'],
    lastGenerated: '2023-06-12T08:00:00'
  },
  {
    id: 2,
    name: 'Weekly Social Media Analysis',
    description: 'Detailed analysis of social media performance, engagement metrics, and sentiment trends over the past week.',
    type: 'weekly',
    sections: ['Social Media Metrics', 'Engagement Analysis', 'Sentiment Trends', 'Top Influencers', 'Content Performance'],
    lastGenerated: '2023-06-11T09:30:00'
  },
  {
    id: 3,
    name: 'Monthly Executive Summary',
    description: 'High-level overview of media performance, competitive analysis, and strategic insights for executive team.',
    type: 'monthly',
    sections: ['Executive Summary', 'Key Performance Indicators', 'Competitive Analysis', 'Strategic Recommendations'],
    lastGenerated: '2023-06-01T10:15:00'
  },
  {
    id: 4,
    name: 'Competitive Analysis Report',
    description: 'In-depth comparison of Safaricom Ethiopia media presence versus competitors in the telecom industry.',
    type: 'custom',
    sections: ['Market Share Analysis', 'Share of Voice', 'Sentiment Comparison', 'Message Penetration', 'SWOT Analysis'],
    lastGenerated: '2023-05-15T14:20:00'
  },
  {
    id: 5,
    name: 'Crisis Monitoring Report',
    description: 'Real-time analysis of media coverage during crisis situations with sentiment and reach metrics.',
    type: 'custom',
    sections: ['Crisis Timeline', 'Media Coverage Analysis', 'Sentiment Tracking', 'Key Messages Evaluation', 'Recommended Actions'],
    lastGenerated: 'Never'
  }];


  // Sample scheduled reports
  const scheduledReports = [
  {
    id: 1,
    templateName: 'Daily Media Overview',
    frequency: 'Daily',
    time: '08:00',
    recipients: ['media.team@safaricom.et', 'pr.department@safaricom.et'],
    formats: ['PDF', 'Email'],
    nextScheduled: '2023-06-13T08:00:00',
    status: 'active'
  },
  {
    id: 2,
    templateName: 'Weekly Social Media Analysis',
    frequency: 'Weekly',
    day: 'Monday',
    time: '09:00',
    recipients: ['social.media@safaricom.et', 'marketing@safaricom.et'],
    formats: ['PDF', 'Email', 'Dashboard'],
    nextScheduled: '2023-06-19T09:00:00',
    status: 'active'
  },
  {
    id: 3,
    templateName: 'Monthly Executive Summary',
    frequency: 'Monthly',
    day: '1st',
    time: '10:00',
    recipients: ['executive.team@safaricom.et', 'ceo@safaricom.et'],
    formats: ['PDF', 'Email', 'Dashboard'],
    nextScheduled: '2023-07-01T10:00:00',
    status: 'active'
  },
  {
    id: 4,
    templateName: 'Competitive Analysis Report',
    frequency: 'Quarterly',
    day: '1st (Quarter start)',
    time: '14:00',
    recipients: ['strategy@safaricom.et', 'executive.team@safaricom.et'],
    formats: ['PDF', 'Email', 'Dashboard'],
    nextScheduled: '2023-07-01T14:00:00',
    status: 'inactive'
  }];


  // Sample generated reports history
  const reportsHistory = [
  {
    id: 1,
    reportName: 'Daily Media Overview',
    generatedOn: '2023-06-12T08:00:00',
    generatedBy: 'Automated Schedule',
    size: '2.4MB',
    format: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 2,
    reportName: 'Daily Media Overview',
    generatedOn: '2023-06-11T08:00:00',
    generatedBy: 'Automated Schedule',
    size: '2.2MB',
    format: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 3,
    reportName: 'Weekly Social Media Analysis',
    generatedOn: '2023-06-11T09:30:00',
    generatedBy: 'Automated Schedule',
    size: '5.7MB',
    format: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 4,
    reportName: 'Daily Media Overview',
    generatedOn: '2023-06-10T08:00:00',
    generatedBy: 'Automated Schedule',
    size: '2.5MB',
    format: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 5,
    reportName: 'Monthly Executive Summary',
    generatedOn: '2023-06-01T10:15:00',
    generatedBy: 'Automated Schedule',
    size: '8.3MB',
    format: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 6,
    reportName: 'Competitive Analysis Report',
    generatedOn: '2023-05-15T14:20:00',
    generatedBy: 'John Smith',
    size: '7.1MB',
    format: 'PDF',
    downloadUrl: '#'
  }];


  const getStatusClass = (status) => {
    return status === 'active' ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500';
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

  const handleGenerateReport = (template) => {
    setSelectedTemplate(template);
    // In a real implementation, this would trigger the report generation process
    alert(`Generating ${template.name} report...`);
  };

  const handleScheduleReport = (template) => {
    setSelectedTemplate(template);
    setShowScheduleModal(true);
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 bg-[#121212] min-h-screen" data-id="jzhj4wjm3" data-path="components/ReportGenerator.js">
      <div className="mb-8" data-id="u6mxj8zk5" data-path="components/ReportGenerator.js">
        <h1 className="text-3xl font-bold text-white" data-id="19nt7i6a8" data-path="components/ReportGenerator.js">Report Generator</h1>
        <p className="text-gray-400 mt-1" data-id="atzrs22qf" data-path="components/ReportGenerator.js">Create, schedule, and manage custom media monitoring reports</p>
      </div>
      
      {/* Report Tabs */}
      <div className="flex border-b border-gray-800 mb-6" data-id="154nkus7z" data-path="components/ReportGenerator.js">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'templates' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('templates')} data-id="28lroi8u8" data-path="components/ReportGenerator.js">

          Report Templates
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'scheduled' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('scheduled')} data-id="gvihbi2er" data-path="components/ReportGenerator.js">

          Scheduled Reports
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'history' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('history')} data-id="eh2evdsw6" data-path="components/ReportGenerator.js">

          Report History
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'custom' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('custom')} data-id="ikvgmshhh" data-path="components/ReportGenerator.js">

          Custom Report Builder
        </button>
      </div>
      
      {/* Report Templates */}
      {activeTab === 'templates' &&
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-id="g3ad9w23t" data-path="components/ReportGenerator.js">
          {reportTemplates.map((template) =>
        <div key={template.id} className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 hover:border-[#00E5FF] transition-colors" data-id="ntvqgpe26" data-path="components/ReportGenerator.js">
              <div className="flex justify-between items-start mb-3" data-id="u1vumsiwj" data-path="components/ReportGenerator.js">
                <h3 className="text-xl font-medium text-white" data-id="abt2q1zhj" data-path="components/ReportGenerator.js">{template.name}</h3>
                <span className="px-3 py-1 bg-[#252525] rounded-full text-xs uppercase text-gray-400" data-id="meed50b64" data-path="components/ReportGenerator.js">
                  {template.type}
                </span>
              </div>
              <p className="text-gray-300 mb-4" data-id="9wkvjaabx" data-path="components/ReportGenerator.js">{template.description}</p>
              
              <div className="space-y-2 mb-4" data-id="eqump5ng1" data-path="components/ReportGenerator.js">
                <h4 className="text-sm font-medium text-gray-400" data-id="uspxfu06o" data-path="components/ReportGenerator.js">Report Sections:</h4>
                <ul className="space-y-1" data-id="eee1wv3iq" data-path="components/ReportGenerator.js">
                  {template.sections.map((section, index) =>
              <li key={index} className="text-sm text-gray-300 flex items-center" data-id="609cty2yh" data-path="components/ReportGenerator.js">
                      <i className="fas fa-check text-[#00E5FF] mr-2 text-xs" data-id="qlmnds2ol" data-path="components/ReportGenerator.js"></i>
                      {section}
                    </li>
              )}
                </ul>
              </div>
              
              <div className="text-sm text-gray-400 mb-4" data-id="bap1185qg" data-path="components/ReportGenerator.js">
                Last Generated: {template.lastGenerated === 'Never' ? 'Never' : formatDate(template.lastGenerated)}
              </div>
              
              <div className="flex space-x-3" data-id="0j2a92rgb" data-path="components/ReportGenerator.js">
                <button
              className="flex-1 px-3 py-2 bg-[#6200EA] hover:bg-[#6200EA]/90 rounded-lg text-white text-sm flex items-center justify-center"
              onClick={() => handleGenerateReport(template)} data-id="lun7tgemv" data-path="components/ReportGenerator.js">

                  <i className="fas fa-file-alt mr-2" data-id="wofx4kq99" data-path="components/ReportGenerator.js"></i> Generate Now
                </button>
                <button
              className="flex-1 px-3 py-2 bg-[#252525] hover:bg-[#333] rounded-lg text-white text-sm flex items-center justify-center"
              onClick={() => handleScheduleReport(template)} data-id="bb56k7rp5" data-path="components/ReportGenerator.js">

                  <i className="fas fa-clock mr-2" data-id="ged4abyvz" data-path="components/ReportGenerator.js"></i> Schedule
                </button>
              </div>
            </div>
        )}
          
          {/* Create New Template Card */}
          <div className="bg-[#252525] rounded-xl p-6 border border-gray-800 border-dashed flex flex-col items-center justify-center text-center" data-id="cp8yinor3" data-path="components/ReportGenerator.js">
            <div className="w-16 h-16 bg-[#333] rounded-full flex items-center justify-center mb-4" data-id="nk89se9e4" data-path="components/ReportGenerator.js">
              <i className="fas fa-plus text-[#00E5FF] text-xl" data-id="o66ifoe7t" data-path="components/ReportGenerator.js"></i>
            </div>
            <h3 className="text-xl font-medium text-white mb-2" data-id="36sfm1qkp" data-path="components/ReportGenerator.js">Create New Template</h3>
            <p className="text-gray-400 mb-4" data-id="zdvm4an19" data-path="components/ReportGenerator.js">Design a custom report template tailored to your specific needs</p>
            <button className="px-4 py-2 bg-[#333] hover:bg-[#444] rounded-lg text-white" data-id="zdqg9sfr0" data-path="components/ReportGenerator.js">
              Create Template
            </button>
          </div>
        </div>
      }
      
      {/* Scheduled Reports */}
      {activeTab === 'scheduled' &&
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 overflow-hidden" data-id="ywh6melj5" data-path="components/ReportGenerator.js">
          <div className="overflow-x-auto" data-id="uk9kgl8go" data-path="components/ReportGenerator.js">
            <table className="min-w-full divide-y divide-gray-800" data-id="4l289zcx4" data-path="components/ReportGenerator.js">
              <thead className="bg-[#252525]" data-id="lmvozipax" data-path="components/ReportGenerator.js">
                <tr data-id="0gwknlps4" data-path="components/ReportGenerator.js">
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="l82pvp7ke" data-path="components/ReportGenerator.js">
                    Report Name
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="1nxnqd8eg" data-path="components/ReportGenerator.js">
                    Frequency
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="m1ab64wp2" data-path="components/ReportGenerator.js">
                    Recipients
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="bsylbwz4o" data-path="components/ReportGenerator.js">
                    Next Scheduled
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="diisp7hsj" data-path="components/ReportGenerator.js">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="pwjtg0h7k" data-path="components/ReportGenerator.js">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[#1E1E1E] divide-y divide-gray-800" data-id="nclru1h0i" data-path="components/ReportGenerator.js">
                {scheduledReports.map((report) =>
              <tr key={report.id} className="hover:bg-[#252525]" data-id="evi3nitd9" data-path="components/ReportGenerator.js">
                    <td className="px-6 py-4 whitespace-nowrap" data-id="lsxs16ip6" data-path="components/ReportGenerator.js">
                      <div className="text-sm font-medium text-white" data-id="k8i9z7q2g" data-path="components/ReportGenerator.js">{report.templateName}</div>
                    </td>
                    <td className="px-6 py-4" data-id="cru5ma3pj" data-path="components/ReportGenerator.js">
                      <div className="text-sm text-gray-300" data-id="b01kmnr26" data-path="components/ReportGenerator.js">{report.frequency}</div>
                      <div className="text-xs text-gray-400" data-id="4auc59f5b" data-path="components/ReportGenerator.js">
                        {report.frequency !== 'Daily' && `${report.day}, `}{report.time}
                      </div>
                    </td>
                    <td className="px-6 py-4" data-id="or3sq9q7i" data-path="components/ReportGenerator.js">
                      <div className="text-sm text-gray-300" data-id="3x5ko6n7q" data-path="components/ReportGenerator.js">{report.recipients.length} recipients</div>
                      <div className="text-xs text-gray-400" data-id="4nwd4q1pv" data-path="components/ReportGenerator.js">{report.formats.join(', ')}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300" data-id="yuz2e3f5v" data-path="components/ReportGenerator.js">
                      {formatDate(report.nextScheduled)}
                    </td>
                    <td className="px-6 py-4" data-id="lb2j3kvao" data-path="components/ReportGenerator.js">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(report.status)}`} data-id="ign63t8m0" data-path="components/ReportGenerator.js">
                        {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium" data-id="1wtb7gwen" data-path="components/ReportGenerator.js">
                      <div className="flex justify-end space-x-2" data-id="k2nkq46u2" data-path="components/ReportGenerator.js">
                        <button className="text-gray-400 hover:text-white p-1" data-id="e31xcs2dd" data-path="components/ReportGenerator.js">
                          <i className="fas fa-edit" data-id="cb97o12k0" data-path="components/ReportGenerator.js"></i>
                        </button>
                        <button className="text-gray-400 hover:text-white p-1" data-id="bkv6f6ak7" data-path="components/ReportGenerator.js">
                          <i className="fas fa-cog" data-id="vvt6kgd2r" data-path="components/ReportGenerator.js"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-400 p-1" data-id="vxfsfkobx" data-path="components/ReportGenerator.js">
                          <i className="fas fa-trash-alt" data-id="1wb9v5ep0" data-path="components/ReportGenerator.js"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
          
          <div className="bg-[#252525] p-4 flex justify-center" data-id="v0oiq2n1b" data-path="components/ReportGenerator.js">
            <button className="px-4 py-2 gradient-btn rounded-lg text-white flex items-center" data-id="zjiiqkhii" data-path="components/ReportGenerator.js">
              <i className="fas fa-plus mr-2" data-id="ri5e3vxg0" data-path="components/ReportGenerator.js"></i> Schedule New Report
            </button>
          </div>
        </div>
      }
      
      {/* Report History */}
      {activeTab === 'history' &&
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 overflow-hidden" data-id="3qqls4log" data-path="components/ReportGenerator.js">
          <div className="overflow-x-auto" data-id="tfom6clnu" data-path="components/ReportGenerator.js">
            <table className="min-w-full divide-y divide-gray-800" data-id="a2lyqwfqf" data-path="components/ReportGenerator.js">
              <thead className="bg-[#252525]" data-id="qnczyj7q6" data-path="components/ReportGenerator.js">
                <tr data-id="ouwskpiff" data-path="components/ReportGenerator.js">
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="q7nbas975" data-path="components/ReportGenerator.js">
                    Report Name
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="a1od4tq72" data-path="components/ReportGenerator.js">
                    Generated On
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="wz9tosv5u" data-path="components/ReportGenerator.js">
                    Generated By
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="u4mbilgls" data-path="components/ReportGenerator.js">
                    Format
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="v3slet2wk" data-path="components/ReportGenerator.js">
                    Size
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="dr8v75zap" data-path="components/ReportGenerator.js">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[#1E1E1E] divide-y divide-gray-800" data-id="dw244g6w2" data-path="components/ReportGenerator.js">
                {reportsHistory.map((report) =>
              <tr key={report.id} className="hover:bg-[#252525]" data-id="y99cvn6rf" data-path="components/ReportGenerator.js">
                    <td className="px-6 py-4 whitespace-nowrap" data-id="6g2ul0uhc" data-path="components/ReportGenerator.js">
                      <div className="text-sm font-medium text-white" data-id="w9uwkgf1u" data-path="components/ReportGenerator.js">{report.reportName}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300" data-id="3a42f8msd" data-path="components/ReportGenerator.js">
                      {formatDate(report.generatedOn)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300" data-id="9o7c4dmjw" data-path="components/ReportGenerator.js">
                      {report.generatedBy}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300" data-id="r9hbrub9p" data-path="components/ReportGenerator.js">
                      <span className="px-2 py-1 bg-[#252525] rounded-full text-xs uppercase text-gray-400" data-id="o5jsoke3c" data-path="components/ReportGenerator.js">
                        {report.format}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300" data-id="pw5yqjk1o" data-path="components/ReportGenerator.js">
                      {report.size}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium" data-id="w83jjhvww" data-path="components/ReportGenerator.js">
                      <div className="flex justify-end space-x-2" data-id="ld5q9dcch" data-path="components/ReportGenerator.js">
                        <a
                      href={report.downloadUrl}
                      className="text-[#00E5FF] hover:text-[#00E5FF]/80 px-3 py-1 bg-[#00E5FF]/10 rounded-lg flex items-center" data-id="mgmu34qdo" data-path="components/ReportGenerator.js">

                          <i className="fas fa-download mr-1" data-id="yl38a6ljt" data-path="components/ReportGenerator.js"></i> Download
                        </a>
                        <button className="text-gray-400 hover:text-white p-1" data-id="2ezpusi78" data-path="components/ReportGenerator.js">
                          <i className="fas fa-share-alt" data-id="1jxxk609l" data-path="components/ReportGenerator.js"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
          
          <div className="bg-[#252525] p-4 flex justify-between items-center" data-id="6bzli12ak" data-path="components/ReportGenerator.js">
            <div className="text-gray-400" data-id="8xqlij30c" data-path="components/ReportGenerator.js">
              Showing 6 of 24 reports
            </div>
            <div className="flex space-x-2" data-id="glrs23mz7" data-path="components/ReportGenerator.js">
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="grwescbq1" data-path="components/ReportGenerator.js">
                Previous
              </button>
              <button className="px-3 py-1 bg-[#6200EA] rounded-lg text-white text-sm" data-id="pueabvvm9" data-path="components/ReportGenerator.js">
                1
              </button>
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="4zisl9epj" data-path="components/ReportGenerator.js">
                2
              </button>
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="h63ja0hpj" data-path="components/ReportGenerator.js">
                3
              </button>
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="j5moey53h" data-path="components/ReportGenerator.js">
                Next
              </button>
            </div>
          </div>
        </div>
      }
      
      {/* Custom Report Builder */}
      {activeTab === 'custom' &&
      <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800" data-id="4li5hivjf" data-path="components/ReportGenerator.js">
          <h3 className="text-xl font-medium text-white mb-6" data-id="8fqd37tjd" data-path="components/ReportGenerator.js">Custom Report Builder</h3>
          
          <div className="space-y-6" data-id="q9rcrqb49" data-path="components/ReportGenerator.js">
            <div data-id="kfqjv0ann" data-path="components/ReportGenerator.js">
              <label className="block text-sm text-gray-400 mb-2" data-id="sb3gf2olm" data-path="components/ReportGenerator.js">Report Name</label>
              <input
              type="text"
              className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
              placeholder="Enter report name..." data-id="mjjr9ab75" data-path="components/ReportGenerator.js" />

            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-id="3784xfxnc" data-path="components/ReportGenerator.js">
              <div data-id="w14c7ri1r" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-2" data-id="2vch8o46j" data-path="components/ReportGenerator.js">Date Range</label>
                <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="fs1kmqgx4" data-path="components/ReportGenerator.js">
                  <option value="last24" data-id="ycxgkfe1z" data-path="components/ReportGenerator.js">Last 24 Hours</option>
                  <option value="last7" data-id="73t4nznnx" data-path="components/ReportGenerator.js">Last 7 Days</option>
                  <option value="last30" data-id="out299p3k" data-path="components/ReportGenerator.js">Last 30 Days</option>
                  <option value="last90" data-id="4wn4j16bu" data-path="components/ReportGenerator.js">Last 90 Days</option>
                  <option value="custom" data-id="s9pi31gvu" data-path="components/ReportGenerator.js">Custom Range</option>
                </select>
              </div>
              
              <div data-id="iat32wtsd" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-2" data-id="o5wzyh0r2" data-path="components/ReportGenerator.js">Media Types</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-1" data-id="exxrz0diu" data-path="components/ReportGenerator.js">
                  <label className="flex items-center space-x-2" data-id="u0n9fe18y" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="d6fk9ni53" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="5ahfrsdmw" data-path="components/ReportGenerator.js">Social Media</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="r55l2vprv" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="zswjg4i9c" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="wtmte8p9m" data-path="components/ReportGenerator.js">News</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="722fenpg4" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="tkg8cfa81" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="9433wclvw" data-path="components/ReportGenerator.js">TV</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="pirb08jtd" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="jwrom5m06" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="lfwkfusf6" data-path="components/ReportGenerator.js">Radio</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="b6x68d969" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="m449rmrxs" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="km0romchr" data-path="components/ReportGenerator.js">Blogs</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="36n2skyzb" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="usj6ujfdd" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="mgi6a2xt5" data-path="components/ReportGenerator.js">Forums</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div data-id="4n7phzz9m" data-path="components/ReportGenerator.js">
              <label className="block text-sm text-gray-400 mb-2" data-id="e7re86dxv" data-path="components/ReportGenerator.js">Report Sections</label>
              <div className="bg-[#252525] border border-gray-700 rounded-lg p-4" data-id="imr9m5p4k" data-path="components/ReportGenerator.js">
                <div className="space-y-3" data-id="f4xtv1imd" data-path="components/ReportGenerator.js">
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="z7c4pw6km" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="3hct55rpv" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="2dyxgd4eg" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="c6vfdxhxx" data-path="components/ReportGenerator.js">Executive Summary</span>
                    </label>
                    <div className="flex space-x-2" data-id="jvqwl4prl" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="2nxwebjg3" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="2hybsrbjf" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="b6p3hryjk" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="bg9k8cvz0" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="vblmsoc7h" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="b4y3trmx6" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="ld498w2nx" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="yfzmtbsk0" data-path="components/ReportGenerator.js">Media Mentions Overview</span>
                    </label>
                    <div className="flex space-x-2" data-id="ywhd3d26e" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="qn7vgf0ep" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="5r3bebx8h" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="frah05yyq" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="u4yp17uhk" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="sodcqc60k" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="5s5fi1ggx" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="7di69hjt2" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="pxbnlf029" data-path="components/ReportGenerator.js">Sentiment Analysis</span>
                    </label>
                    <div className="flex space-x-2" data-id="kkg35m68r" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="9yot6vqbz" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="4xn625toq" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="ithoa6lcb" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="i4f2adntt" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="odpiwj7vp" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="zvabh3e7i" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="e2rrsyumu" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="2tcnuz6td" data-path="components/ReportGenerator.js">Top Stories & Mentions</span>
                    </label>
                    <div className="flex space-x-2" data-id="z5sa54v5k" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="c909dl379" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="093atopzz" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="zbjk6qaff" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="fcy2z5nls" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="fihmr5luu" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="n8cm1oxmx" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="atjnx02fe" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="cbmrf2jsu" data-path="components/ReportGenerator.js">Geographic Analysis</span>
                    </label>
                    <div className="flex space-x-2" data-id="5rymf81dr" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="glgzcj85o" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="2zxmmmee6" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="2ko7r0rsz" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="1bv9dqsiq" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="5476aras0" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="1njoo6ej6" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="n80pcavt3" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="n5v034a4f" data-path="components/ReportGenerator.js">Competitive Analysis</span>
                    </label>
                    <div className="flex space-x-2" data-id="0kzup0enw" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="3pryw3jdg" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="tvov4ir4g" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="036r0qxfw" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="d16gpwqt4" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between bg-[#333] p-3 rounded-lg" data-id="soctqr49g" data-path="components/ReportGenerator.js">
                    <label className="flex items-center space-x-2" data-id="z2prflm0z" data-path="components/ReportGenerator.js">
                      <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="oirtwaj7l" data-path="components/ReportGenerator.js" />
                      <span className="text-white" data-id="bc1jgc0sa" data-path="components/ReportGenerator.js">Strategic Recommendations</span>
                    </label>
                    <div className="flex space-x-2" data-id="ye0p20n6p" data-path="components/ReportGenerator.js">
                      <button className="text-gray-400 hover:text-white" data-id="kgopvle9g" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-up" data-id="u8xl9hibt" data-path="components/ReportGenerator.js"></i>
                      </button>
                      <button className="text-gray-400 hover:text-white" data-id="yivhvvkx1" data-path="components/ReportGenerator.js">
                        <i className="fas fa-chevron-down" data-id="m8fwrxprg" data-path="components/ReportGenerator.js"></i>
                      </button>
                    </div>
                  </div>
                  
                  <button className="w-full py-2 bg-[#333] hover:bg-[#444] text-white rounded-lg flex items-center justify-center" data-id="fcl8cagyq" data-path="components/ReportGenerator.js">
                    <i className="fas fa-plus mr-2" data-id="sv6hujhyj" data-path="components/ReportGenerator.js"></i> Add Section
                  </button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-id="m2579r8e1" data-path="components/ReportGenerator.js">
              <div data-id="0w1tin2sg" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-2" data-id="mbqgg1cxn" data-path="components/ReportGenerator.js">Delivery Format</label>
                <div className="space-y-2" data-id="hbyyurlbc" data-path="components/ReportGenerator.js">
                  <label className="flex items-center space-x-2" data-id="m7t3sosov" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="dct75qa8u" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="qmu21z8jr" data-path="components/ReportGenerator.js">PDF Report</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="wvguptc53" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="4ud5rn87m" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="vlded2c98" data-path="components/ReportGenerator.js">Excel Data Export</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="31bus06po" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="2apkapk08" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="19xjxz6hw" data-path="components/ReportGenerator.js">PowerPoint Presentation</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="l9q2e3gz2" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="cel2ca5wk" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="wezhnd92z" data-path="components/ReportGenerator.js">Interactive Dashboard</span>
                  </label>
                </div>
              </div>
              
              <div data-id="00szixjaz" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-2" data-id="x7gu225m8" data-path="components/ReportGenerator.js">Recipients</label>
                <textarea
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter email addresses (one per line)..."
                rows="5" data-id="m57ishwgf" data-path="components/ReportGenerator.js">
              </textarea>
                <p className="mt-1 text-xs text-gray-500" data-id="jpimbi2qy" data-path="components/ReportGenerator.js">Separate email addresses with a new line or comma</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-end space-x-3" data-id="vowqhj8kl" data-path="components/ReportGenerator.js">
            <button className="px-4 py-2 bg-[#252525] hover:bg-[#333] rounded-lg text-white" data-id="1c8xek1xr" data-path="components/ReportGenerator.js">
              Save as Template
            </button>
            <button className="px-4 py-2 bg-[#252525] hover:bg-[#333] rounded-lg text-white" data-id="a5nyfgbo0" data-path="components/ReportGenerator.js">
              Schedule Report
            </button>
            <button className="px-4 py-2 gradient-btn rounded-lg text-white" data-id="nvpoukt4y" data-path="components/ReportGenerator.js">
              Generate Report
            </button>
          </div>
        </div>
      }
      
      {/* Schedule Report Modal */}
      {showScheduleModal &&
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-id="s9j0s5rfg" data-path="components/ReportGenerator.js">
          <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 w-full max-w-md" data-id="79qdg2of3" data-path="components/ReportGenerator.js">
            <div className="flex justify-between items-center mb-6" data-id="gzh1b6gj6" data-path="components/ReportGenerator.js">
              <h3 className="text-xl font-medium text-white" data-id="6ny2tc8m3" data-path="components/ReportGenerator.js">Schedule Report</h3>
              <button
              className="text-gray-400 hover:text-white"
              onClick={() => setShowScheduleModal(false)} data-id="tr916isoo" data-path="components/ReportGenerator.js">

                <i className="fas fa-times" data-id="5dwq7ogj8" data-path="components/ReportGenerator.js"></i>
              </button>
            </div>
            
            <div className="space-y-4" data-id="k9ddf7jxk" data-path="components/ReportGenerator.js">
              <div data-id="yxst0u6xr" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="4n1h0wlzd" data-path="components/ReportGenerator.js">Report Template</label>
                <input
                type="text"
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                value={selectedTemplate ? selectedTemplate.name : ''}
                disabled data-id="eg2ud274b" data-path="components/ReportGenerator.js" />

              </div>
              
              <div data-id="rxoxy7urk" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="s76xtfuru" data-path="components/ReportGenerator.js">Frequency</label>
                <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="v1fijmgif" data-path="components/ReportGenerator.js">
                  <option value="daily" data-id="5johinn74" data-path="components/ReportGenerator.js">Daily</option>
                  <option value="weekly" data-id="moj90tg3n" data-path="components/ReportGenerator.js">Weekly</option>
                  <option value="monthly" data-id="9b3x6w2pq" data-path="components/ReportGenerator.js">Monthly</option>
                  <option value="quarterly" data-id="rykfk2xym" data-path="components/ReportGenerator.js">Quarterly</option>
                </select>
              </div>
              
              <div data-id="8kwshlrb3" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="w5mz6dsac" data-path="components/ReportGenerator.js">Time</label>
                <input
                type="time"
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                defaultValue="08:00" data-id="442kldkgc" data-path="components/ReportGenerator.js" />

              </div>
              
              <div data-id="vv2sxqvyj" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="48qnfvkdh" data-path="components/ReportGenerator.js">Recipients</label>
                <textarea
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter email addresses (one per line)..."
                rows="3" data-id="wjbusc2pl" data-path="components/ReportGenerator.js">
              </textarea>
              </div>
              
              <div data-id="146s55rol" data-path="components/ReportGenerator.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="vqga5ltwy" data-path="components/ReportGenerator.js">Format</label>
                <div className="grid grid-cols-2 gap-2 mt-1" data-id="we3o4h6g6" data-path="components/ReportGenerator.js">
                  <label className="flex items-center space-x-2" data-id="o9a0tvhsr" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="zplfqgm4j" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="7nb23sr9g" data-path="components/ReportGenerator.js">PDF</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="k6xn8fdhy" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="k5ov7ebai" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="zegfpep7l" data-path="components/ReportGenerator.js">Email</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="yvi2wvpva" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="bvn25v57u" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="4fdewdiot" data-path="components/ReportGenerator.js">Excel</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="0arrsvhor" data-path="components/ReportGenerator.js">
                    <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="jgsgom3zn" data-path="components/ReportGenerator.js" />
                    <span className="text-gray-300" data-id="74l078zi0" data-path="components/ReportGenerator.js">Dashboard</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6" data-id="3pbnlyrzy" data-path="components/ReportGenerator.js">
              <button
              className="px-4 py-2 border border-gray-700 text-white rounded-lg hover:bg-[#252525]"
              onClick={() => setShowScheduleModal(false)} data-id="ugge3vm3g" data-path="components/ReportGenerator.js">

                Cancel
              </button>
              <button
              className="px-4 py-2 gradient-btn rounded-lg text-white"
              onClick={() => {
                alert('Report scheduled successfully!');
                setShowScheduleModal(false);
              }} data-id="8j62lgbwi" data-path="components/ReportGenerator.js">

                Schedule Report
              </button>
            </div>
          </div>
        </div>
      }
    </div>);

}