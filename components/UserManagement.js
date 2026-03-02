function UserManagement({ selectedLanguage }) {
  const [activeTab, setActiveTab] = React.useState('users');
  const [showAddUserModal, setShowAddUserModal] = React.useState(false);
  const [showRoleModal, setShowRoleModal] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState(null);

  // Sample users data
  const [users, setUsers] = React.useState([
  {
    id: 1,
    name: 'Abebe Kebede',
    email: 'abebe.kebede@safaricom.et',
    role: 'Administrator',
    department: 'IT',
    lastLogin: '2023-06-12T09:15:30',
    status: 'active'
  },
  {
    id: 2,
    name: 'Sara Mohammed',
    email: 'sara.mohammed@safaricom.et',
    role: 'Analyst',
    department: 'Marketing',
    lastLogin: '2023-06-11T14:22:15',
    status: 'active'
  },
  {
    id: 3,
    name: 'Dawit Alemu',
    email: 'dawit.alemu@safaricom.et',
    role: 'Manager',
    department: 'Public Relations',
    lastLogin: '2023-06-09T11:45:00',
    status: 'active'
  },
  {
    id: 4,
    name: 'Tigist Haile',
    email: 'tigist.haile@safaricom.et',
    role: 'Viewer',
    department: 'Executive Office',
    lastLogin: '2023-06-08T16:30:45',
    status: 'active'
  },
  {
    id: 5,
    name: 'Daniel Bekele',
    email: 'daniel.bekele@safaricom.et',
    role: 'Analyst',
    department: 'Customer Service',
    lastLogin: '2023-06-05T10:20:10',
    status: 'inactive'
  },
  {
    id: 6,
    name: 'Hiwot Girma',
    email: 'hiwot.girma@safaricom.et',
    role: 'Viewer',
    department: 'Sales',
    lastLogin: '2023-06-01T09:05:30',
    status: 'active'
  }]
  );

  // Sample roles data
  const [roles, setRoles] = React.useState([
  {
    id: 1,
    name: 'Administrator',
    description: 'Full access to all system features and settings including user management.',
    users: 1,
    permissions: [
    'dashboard_access', 'media_sources_access', 'sentiment_analysis_access', 'alerts_management',
    'reports_management', 'user_management', 'system_configuration']

  },
  {
    id: 2,
    name: 'Manager',
    description: 'Access to dashboard, analysis features, and reporting capabilities.',
    users: 1,
    permissions: [
    'dashboard_access', 'media_sources_access', 'sentiment_analysis_access', 'alerts_view',
    'reports_management']

  },
  {
    id: 3,
    name: 'Analyst',
    description: 'Access to analysis tools and ability to create reports.',
    users: 2,
    permissions: [
    'dashboard_access', 'media_sources_access', 'sentiment_analysis_access', 'alerts_view',
    'reports_view', 'reports_create']

  },
  {
    id: 4,
    name: 'Viewer',
    description: 'Read-only access to dashboard and reports.',
    users: 2,
    permissions: [
    'dashboard_access', 'media_sources_access', 'sentiment_analysis_access', 'reports_view']

  }]
  );

  // Sample activity logs
  const [activityLogs, setActivityLogs] = React.useState([
  {
    id: 1,
    user: 'Abebe Kebede',
    action: 'Added new alert',
    details: 'Created alert "Network Outage Mentions"',
    timestamp: '2023-06-12T10:15:30',
    ipAddress: '10.45.12.85'
  },
  {
    id: 2,
    user: 'Sara Mohammed',
    action: 'Generated report',
    details: 'Generated "Weekly Social Media Analysis" report',
    timestamp: '2023-06-11T15:22:15',
    ipAddress: '10.45.12.90'
  },
  {
    id: 3,
    user: 'Abebe Kebede',
    action: 'Added user',
    details: 'Added user "Hiwot Girma" to the system',
    timestamp: '2023-06-11T11:05:22',
    ipAddress: '10.45.12.85'
  },
  {
    id: 4,
    user: 'Dawit Alemu',
    action: 'Modified alert',
    details: 'Updated alert "Competitor Mentions" threshold settings',
    timestamp: '2023-06-10T09:45:00',
    ipAddress: '10.45.12.92'
  },
  {
    id: 5,
    user: 'Tigist Haile',
    action: 'Logged in',
    details: 'User login',
    timestamp: '2023-06-08T16:30:45',
    ipAddress: '10.45.12.77'
  },
  {
    id: 6,
    user: 'Abebe Kebede',
    action: 'System setting',
    details: 'Updated language support settings',
    timestamp: '2023-06-08T14:15:10',
    ipAddress: '10.45.12.85'
  },
  {
    id: 7,
    user: 'Daniel Bekele',
    action: 'Logged in',
    details: 'User login',
    timestamp: '2023-06-05T10:20:10',
    ipAddress: '10.45.12.88'
  }]
  );

  const getStatusClass = (status) => {
    return status === 'active' ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';

    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
  };

  const toggleUserStatus = (id) => {
    setUsers(users.map((user) => {
      if (user.id === id) {
        return {
          ...user,
          status: user.status === 'active' ? 'inactive' : 'active'
        };
      }
      return user;
    }));
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 bg-[#121212] min-h-screen" data-id="7lnuzgg2k" data-path="components/UserManagement.js">
      <div className="mb-8 flex justify-between items-center" data-id="0h1nxaimk" data-path="components/UserManagement.js">
        <div data-id="uuyk3vnl2" data-path="components/UserManagement.js">
          <h1 className="text-3xl font-bold text-white" data-id="ii05zmbuz" data-path="components/UserManagement.js">User Management</h1>
          <p className="text-gray-400 mt-1" data-id="y8r43179z" data-path="components/UserManagement.js">Manage users, roles, and access control</p>
        </div>
        <div className="flex space-x-3" data-id="i6mmvlsra" data-path="components/UserManagement.js">
          {activeTab === 'users' &&
          <button
            className="gradient-btn px-4 py-2 rounded-lg flex items-center"
            onClick={() => setShowAddUserModal(true)} data-id="yofrkwfk4" data-path="components/UserManagement.js">

              <i className="fas fa-user-plus mr-2" data-id="3aassq2id" data-path="components/UserManagement.js"></i> Add User
            </button>
          }
          {activeTab === 'roles' &&
          <button
            className="gradient-btn px-4 py-2 rounded-lg flex items-center"
            onClick={() => setShowRoleModal(true)} data-id="vh3ixh7ai" data-path="components/UserManagement.js">

              <i className="fas fa-plus mr-2" data-id="9qm3ev1yh" data-path="components/UserManagement.js"></i> Create Role
            </button>
          }
        </div>
      </div>
      
      {/* User Management Tabs */}
      <div className="flex border-b border-gray-800 mb-6" data-id="7brsv40ls" data-path="components/UserManagement.js">
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'users' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('users')} data-id="kfug4rahk" data-path="components/UserManagement.js">

          Users
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'roles' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('roles')} data-id="abrutel1v" data-path="components/UserManagement.js">

          Roles & Permissions
        </button>
        <button
          className={`px-4 py-2 font-medium ${activeTab === 'activity' ? 'text-[#00E5FF] border-b-2 border-[#00E5FF]' : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab('activity')} data-id="v8e85y3zj" data-path="components/UserManagement.js">

          Activity Log
        </button>
      </div>
      
      {/* Users Tab */}
      {activeTab === 'users' &&
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" data-id="pusf6qajl" data-path="components/UserManagement.js">
          <div className="lg:col-span-3" data-id="7rd30zt5n" data-path="components/UserManagement.js">
            <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 overflow-hidden" data-id="zlc4nxrkc" data-path="components/UserManagement.js">
              <div className="px-6 py-4 bg-[#252525] flex justify-between items-center" data-id="h0pykl5z0" data-path="components/UserManagement.js">
                <h3 className="text-lg font-medium text-white" data-id="hlzb3oomv" data-path="components/UserManagement.js">User List</h3>
                <div className="relative" data-id="2ger8xa0b" data-path="components/UserManagement.js">
                  <input
                  type="text"
                  className="bg-[#333] border border-gray-700 rounded-full pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[#00E5FF] w-64"
                  placeholder="Search users..." data-id="z6ho6len8" data-path="components/UserManagement.js" />

                  <span className="absolute inset-y-0 left-0 flex items-center pl-3" data-id="sth3c596n" data-path="components/UserManagement.js">
                    <i className="fas fa-search text-gray-400" data-id="ocae0mxa7" data-path="components/UserManagement.js"></i>
                  </span>
                </div>
              </div>
              <div className="overflow-x-auto" data-id="grioecase" data-path="components/UserManagement.js">
                <table className="min-w-full divide-y divide-gray-800" data-id="dycfmxpt5" data-path="components/UserManagement.js">
                  <thead className="bg-[#252525]" data-id="8r35t09uw" data-path="components/UserManagement.js">
                    <tr data-id="oxqtuea2q" data-path="components/UserManagement.js">
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="ukhha0jmq" data-path="components/UserManagement.js">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="cboh6t8wz" data-path="components/UserManagement.js">
                        Role/Department
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="0zq9xntjf" data-path="components/UserManagement.js">
                        Last Login
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="wyohjswxb" data-path="components/UserManagement.js">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="7ef77gdjy" data-path="components/UserManagement.js">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-[#1E1E1E] divide-y divide-gray-800" data-id="014ftdsif" data-path="components/UserManagement.js">
                    {users.map((user) =>
                  <tr
                    key={user.id}
                    className={`hover:bg-[#252525] cursor-pointer ${selectedUser && selectedUser.id === user.id ? 'bg-[#252525]' : ''}`}
                    onClick={() => handleUserClick(user)} data-id="6kjbkme9p" data-path="components/UserManagement.js">

                        <td className="px-6 py-4 whitespace-nowrap" data-id="i2b03ujo0" data-path="components/UserManagement.js">
                          <div className="flex items-center" data-id="ta2za5dvi" data-path="components/UserManagement.js">
                            <div className="flex-shrink-0 h-10 w-10" data-id="iuodlxemw" data-path="components/UserManagement.js">
                              <img
                            className="h-10 w-10 rounded-full"
                            src={`https://ui-avatars.com/api/?name=${user.name.replace(' ', '+')}&background=0D8ABC&color=fff`}
                            alt={user.name} data-id="yx6jsm2m3" data-path="components/UserManagement.js" />

                            </div>
                            <div className="ml-4" data-id="mxqh69axr" data-path="components/UserManagement.js">
                              <div className="text-sm font-medium text-white" data-id="87e3uwnom" data-path="components/UserManagement.js">{user.name}</div>
                              <div className="text-sm text-gray-400" data-id="wzdf3ulmt" data-path="components/UserManagement.js">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap" data-id="cca4iv6xa" data-path="components/UserManagement.js">
                          <div className="text-sm text-white" data-id="rewiomxy7" data-path="components/UserManagement.js">{user.role}</div>
                          <div className="text-sm text-gray-400" data-id="dhzw5jpmk" data-path="components/UserManagement.js">{user.department}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300" data-id="1yijl4xku" data-path="components/UserManagement.js">
                          {formatDate(user.lastLogin)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap" data-id="kqenlfsup" data-path="components/UserManagement.js">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(user.status)}`} data-id="xzf1zpmzh" data-path="components/UserManagement.js">
                            {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium" data-id="hztfk0qeo" data-path="components/UserManagement.js">
                          <div className="flex justify-end space-x-2" onClick={(e) => e.stopPropagation()} data-id="43t4z06kq" data-path="components/UserManagement.js">
                            <button className="text-gray-400 hover:text-white p-1" data-id="mcndrxt7i" data-path="components/UserManagement.js">
                              <i className="fas fa-edit" data-id="czz3ts9qz" data-path="components/UserManagement.js"></i>
                            </button>
                            <button
                          className={`${user.status === 'active' ? 'text-green-500 hover:text-green-400' : 'text-gray-500 hover:text-gray-400'} p-1`}
                          onClick={() => toggleUserStatus(user.id)} data-id="lh3vcdffn" data-path="components/UserManagement.js">

                              <i className={`fas ${user.status === 'active' ? 'fa-toggle-on' : 'fa-toggle-off'}`} data-id="w7gd8fh8t" data-path="components/UserManagement.js"></i>
                            </button>
                            <button
                          className="text-red-500 hover:text-red-400 p-1"
                          onClick={() => deleteUser(user.id)} data-id="wak329b11" data-path="components/UserManagement.js">

                              <i className="fas fa-trash-alt" data-id="4np5k0t2x" data-path="components/UserManagement.js"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                  )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          {/* User Detail Panel */}
          <div data-id="jhemq5qpa" data-path="components/UserManagement.js">
            {selectedUser ?
          <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 p-6" data-id="bl9w4y8zu" data-path="components/UserManagement.js">
                <div className="flex justify-between items-start mb-6" data-id="upx1r4wlf" data-path="components/UserManagement.js">
                  <div className="flex items-center" data-id="78zygeurl" data-path="components/UserManagement.js">
                    <img
                  className="h-16 w-16 rounded-full"
                  src={`https://ui-avatars.com/api/?name=${selectedUser.name.replace(' ', '+')}&background=0D8ABC&color=fff&size=128`}
                  alt={selectedUser.name} data-id="e035y4bow" data-path="components/UserManagement.js" />

                    <div className="ml-4" data-id="e4kv1nox3" data-path="components/UserManagement.js">
                      <h3 className="text-xl font-medium text-white" data-id="3slzb65gu" data-path="components/UserManagement.js">{selectedUser.name}</h3>
                      <p className="text-gray-400" data-id="gxpj18rjc" data-path="components/UserManagement.js">{selectedUser.email}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusClass(selectedUser.status)}`} data-id="fmkl4ytcd" data-path="components/UserManagement.js">
                    {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                  </span>
                </div>
                
                <div className="space-y-4" data-id="we4e542g8" data-path="components/UserManagement.js">
                  <div data-id="alzsbmuq9" data-path="components/UserManagement.js">
                    <h4 className="text-sm font-medium text-gray-400 mb-1" data-id="x30v0b1gz" data-path="components/UserManagement.js">Role</h4>
                    <p className="text-white bg-[#252525] p-2 rounded-lg" data-id="0jz8xjun6" data-path="components/UserManagement.js">{selectedUser.role}</p>
                  </div>
                  
                  <div data-id="lqrrvzkpf" data-path="components/UserManagement.js">
                    <h4 className="text-sm font-medium text-gray-400 mb-1" data-id="8nwlnek98" data-path="components/UserManagement.js">Department</h4>
                    <p className="text-white bg-[#252525] p-2 rounded-lg" data-id="sy2f3p30t" data-path="components/UserManagement.js">{selectedUser.department}</p>
                  </div>
                  
                  <div data-id="ahsye5r5c" data-path="components/UserManagement.js">
                    <h4 className="text-sm font-medium text-gray-400 mb-1" data-id="xu2js5zh4" data-path="components/UserManagement.js">Last Login</h4>
                    <p className="text-white bg-[#252525] p-2 rounded-lg" data-id="47e9txu96" data-path="components/UserManagement.js">{formatDate(selectedUser.lastLogin)}</p>
                  </div>
                  
                  <div data-id="4qt4oxgip" data-path="components/UserManagement.js">
                    <h4 className="text-sm font-medium text-gray-400 mb-1" data-id="df52wuwcu" data-path="components/UserManagement.js">Account Created</h4>
                    <p className="text-white bg-[#252525] p-2 rounded-lg" data-id="r22jdiog5" data-path="components/UserManagement.js">June 1, 2023, 9:00 AM</p>
                  </div>
                </div>
                
                <div className="mt-6 space-y-3" data-id="l9rmclual" data-path="components/UserManagement.js">
                  <button className="w-full py-2 bg-[#252525] hover:bg-[#333] rounded-lg text-white flex items-center justify-center" data-id="4615kbf9v" data-path="components/UserManagement.js">
                    <i className="fas fa-edit mr-2" data-id="vqtxe563o" data-path="components/UserManagement.js"></i> Edit User
                  </button>
                  <button className="w-full py-2 bg-[#252525] hover:bg-[#333] rounded-lg text-white flex items-center justify-center" data-id="j21gp9ejl" data-path="components/UserManagement.js">
                    <i className="fas fa-key mr-2" data-id="sbl9p9lis" data-path="components/UserManagement.js"></i> Reset Password
                  </button>
                  <button
                className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-500 flex items-center justify-center"
                onClick={() => deleteUser(selectedUser.id)} data-id="e9ui50bhg" data-path="components/UserManagement.js">

                    <i className="fas fa-trash-alt mr-2" data-id="sgj9veuyk" data-path="components/UserManagement.js"></i> Delete User
                  </button>
                </div>
              </div> :

          <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 p-6 flex flex-col items-center justify-center text-center h-full" data-id="0bdaydqqt" data-path="components/UserManagement.js">
                <i className="fas fa-user text-4xl text-gray-600 mb-4" data-id="2gec6me3j" data-path="components/UserManagement.js"></i>
                <h3 className="text-lg font-medium text-white mb-2" data-id="bixbk6lrm" data-path="components/UserManagement.js">No User Selected</h3>
                <p className="text-gray-400" data-id="xgtbg38q7" data-path="components/UserManagement.js">Select a user from the list to view details</p>
              </div>
          }
          </div>
        </div>
      }
      
      {/* Roles & Permissions Tab */}
      {activeTab === 'roles' &&
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-id="aaaaukq33" data-path="components/UserManagement.js">
          {roles.map((role) =>
        <div key={role.id} className="bg-[#1E1E1E] rounded-xl border border-gray-800 hover:border-[#00E5FF] transition-colors" data-id="hb2zjwluh" data-path="components/UserManagement.js">
              <div className="p-6" data-id="sfh4fqocj" data-path="components/UserManagement.js">
                <div className="flex justify-between items-start mb-4" data-id="7y9x5xi81" data-path="components/UserManagement.js">
                  <h3 className="text-xl font-medium text-white" data-id="wwcdlz1j6" data-path="components/UserManagement.js">{role.name}</h3>
                  <span className="px-3 py-1 bg-[#252525] rounded-full text-xs text-gray-400" data-id="l9bljqc6j" data-path="components/UserManagement.js">
                    {role.users} {role.users === 1 ? 'user' : 'users'}
                  </span>
                </div>
                <p className="text-gray-300 mb-6" data-id="6sbk6xke2" data-path="components/UserManagement.js">{role.description}</p>
                
                <div className="space-y-3 mb-6" data-id="wpf1xeqq9" data-path="components/UserManagement.js">
                  <h4 className="text-sm font-medium text-gray-400" data-id="urbjej9bj" data-path="components/UserManagement.js">Permissions:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2" data-id="gzlp97f2i" data-path="components/UserManagement.js">
                    {role.permissions.map((permission, i) =>
                <div key={i} className="flex items-center text-sm text-gray-300" data-id="ydkhuv82h" data-path="components/UserManagement.js">
                        <i className="fas fa-check-circle text-[#00E5FF] mr-2" data-id="1wc36txa8" data-path="components/UserManagement.js"></i>
                        {permission.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                      </div>
                )}
                  </div>
                </div>
                
                <div className="flex space-x-3" data-id="x8cgy7gmu" data-path="components/UserManagement.js">
                  <button className="flex-1 px-3 py-2 bg-[#252525] hover:bg-[#333] rounded-lg text-white text-sm flex items-center justify-center" data-id="468hsunwk" data-path="components/UserManagement.js">
                    <i className="fas fa-edit mr-2" data-id="9atjr9udq" data-path="components/UserManagement.js"></i> Edit Role
                  </button>
                  {role.name !== 'Administrator' &&
              <button className="flex-1 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-500 text-sm flex items-center justify-center" data-id="71flc3e8l" data-path="components/UserManagement.js">
                      <i className="fas fa-trash-alt mr-2" data-id="t3bf1itbo" data-path="components/UserManagement.js"></i> Delete
                    </button>
              }
                </div>
              </div>
            </div>
        )}
        </div>
      }
      
      {/* Activity Log Tab */}
      {activeTab === 'activity' &&
      <div className="bg-[#1E1E1E] rounded-xl border border-gray-800 overflow-hidden" data-id="xiashwd3q" data-path="components/UserManagement.js">
          <div className="px-6 py-4 bg-[#252525] flex justify-between items-center" data-id="2u59r1qsy" data-path="components/UserManagement.js">
            <h3 className="text-lg font-medium text-white" data-id="7nb36no1x" data-path="components/UserManagement.js">Activity Log</h3>
            <div className="flex space-x-3" data-id="7efn2m9x2" data-path="components/UserManagement.js">
              <div className="relative" data-id="y19bzfpaz" data-path="components/UserManagement.js">
                <input
                type="text"
                className="bg-[#333] border border-gray-700 rounded-full pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[#00E5FF] w-64"
                placeholder="Search activity..." data-id="k2w3q7hno" data-path="components/UserManagement.js" />

                <span className="absolute inset-y-0 left-0 flex items-center pl-3" data-id="18ij5qa6n" data-path="components/UserManagement.js">
                  <i className="fas fa-search text-gray-400" data-id="uuk004l1o" data-path="components/UserManagement.js"></i>
                </span>
              </div>
              <button className="px-4 py-2 bg-[#333] hover:bg-[#444] rounded-lg text-white" data-id="qfvsojsa3" data-path="components/UserManagement.js">
                <i className="fas fa-filter mr-2" data-id="v6va2pc0m" data-path="components/UserManagement.js"></i> Filter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto" data-id="su2zqat1o" data-path="components/UserManagement.js">
            <table className="min-w-full divide-y divide-gray-800" data-id="gfr5v1yjt" data-path="components/UserManagement.js">
              <thead className="bg-[#252525]" data-id="qpza5r1p5" data-path="components/UserManagement.js">
                <tr data-id="jnda8d84d" data-path="components/UserManagement.js">
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="kzms97lef" data-path="components/UserManagement.js">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="dg07xpt3l" data-path="components/UserManagement.js">
                    Action
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="sdgg3f1a9" data-path="components/UserManagement.js">
                    Details
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="r41nzcxmz" data-path="components/UserManagement.js">
                    Timestamp
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider" data-id="x6d6ez747" data-path="components/UserManagement.js">
                    IP Address
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[#1E1E1E] divide-y divide-gray-800" data-id="4ulif69vt" data-path="components/UserManagement.js">
                {activityLogs.map((log) =>
              <tr key={log.id} className="hover:bg-[#252525]" data-id="n2ezq8pgb" data-path="components/UserManagement.js">
                    <td className="px-6 py-4 whitespace-nowrap" data-id="1oj8zun3a" data-path="components/UserManagement.js">
                      <div className="text-sm font-medium text-white" data-id="fd1ud27ao" data-path="components/UserManagement.js">{log.user}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap" data-id="2p5wbht2q" data-path="components/UserManagement.js">
                      <div className="text-sm text-gray-300" data-id="by485cb9i" data-path="components/UserManagement.js">{log.action}</div>
                    </td>
                    <td className="px-6 py-4" data-id="ayksz1xvu" data-path="components/UserManagement.js">
                      <div className="text-sm text-gray-300" data-id="bt1icrc8v" data-path="components/UserManagement.js">{log.details}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300" data-id="0xetghhjy" data-path="components/UserManagement.js">
                      {formatDate(log.timestamp)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300" data-id="681gs4n7r" data-path="components/UserManagement.js">
                      {log.ipAddress}
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
          <div className="bg-[#252525] p-4 flex justify-between items-center" data-id="lb3c892uk" data-path="components/UserManagement.js">
            <div className="text-gray-400" data-id="09zcxq2bg" data-path="components/UserManagement.js">
              Showing 7 of 120 activities
            </div>
            <div className="flex space-x-2" data-id="ovz4i45uq" data-path="components/UserManagement.js">
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="0tskowerg" data-path="components/UserManagement.js">
                Previous
              </button>
              <button className="px-3 py-1 bg-[#6200EA] rounded-lg text-white text-sm" data-id="bexmwbr9g" data-path="components/UserManagement.js">
                1
              </button>
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="1sfva5unu" data-path="components/UserManagement.js">
                2
              </button>
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="uwjic7frl" data-path="components/UserManagement.js">
                3
              </button>
              <button className="px-3 py-1 bg-[#333] hover:bg-[#444] rounded-lg text-white text-sm" data-id="il24uj364" data-path="components/UserManagement.js">
                Next
              </button>
            </div>
          </div>
        </div>
      }
      
      {/* Add User Modal */}
      {showAddUserModal &&
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-id="immhuchib" data-path="components/UserManagement.js">
          <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 w-full max-w-md" data-id="fuomvgaol" data-path="components/UserManagement.js">
            <div className="flex justify-between items-center mb-6" data-id="xltl921zg" data-path="components/UserManagement.js">
              <h3 className="text-xl font-medium text-white" data-id="a7quifye6" data-path="components/UserManagement.js">Add New User</h3>
              <button
              className="text-gray-400 hover:text-white"
              onClick={() => setShowAddUserModal(false)} data-id="s1klsobvj" data-path="components/UserManagement.js">

                <i className="fas fa-times" data-id="o4y4ztbxw" data-path="components/UserManagement.js"></i>
              </button>
            </div>
            
            <div className="space-y-4" data-id="yy47c9rmx" data-path="components/UserManagement.js">
              <div data-id="aqvt55koc" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="ly21hae8z" data-path="components/UserManagement.js">Full Name</label>
                <input
                type="text"
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter user's full name..." data-id="f5li27uf3" data-path="components/UserManagement.js" />

              </div>
              
              <div data-id="xz7v7usw4" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="kv0tlons2" data-path="components/UserManagement.js">Email</label>
                <input
                type="email"
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter user's email..." data-id="wu2xe3qjb" data-path="components/UserManagement.js" />

              </div>
              
              <div className="grid grid-cols-2 gap-4" data-id="245mt4uwh" data-path="components/UserManagement.js">
                <div data-id="greebj4ky" data-path="components/UserManagement.js">
                  <label className="block text-sm text-gray-400 mb-1" data-id="nb6ittlkm" data-path="components/UserManagement.js">Role</label>
                  <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="u9hpquuvw" data-path="components/UserManagement.js">
                    <option value="" data-id="a5xabtid1" data-path="components/UserManagement.js">Select role...</option>
                    {roles.map((role) =>
                  <option key={role.id} value={role.name} data-id="7z02g72pu" data-path="components/UserManagement.js">{role.name}</option>
                  )}
                  </select>
                </div>
                
                <div data-id="i1jeu60yz" data-path="components/UserManagement.js">
                  <label className="block text-sm text-gray-400 mb-1" data-id="kfbxor58e" data-path="components/UserManagement.js">Department</label>
                  <select className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]" data-id="azay3njwg" data-path="components/UserManagement.js">
                    <option value="" data-id="daj5zhmcy" data-path="components/UserManagement.js">Select department...</option>
                    <option value="IT" data-id="gov56j2ty" data-path="components/UserManagement.js">IT</option>
                    <option value="Marketing" data-id="kzn4w4hlh" data-path="components/UserManagement.js">Marketing</option>
                    <option value="Public Relations" data-id="e31p9rwzs" data-path="components/UserManagement.js">Public Relations</option>
                    <option value="Executive Office" data-id="cotkvsgdp" data-path="components/UserManagement.js">Executive Office</option>
                    <option value="Customer Service" data-id="dwh3txcij" data-path="components/UserManagement.js">Customer Service</option>
                    <option value="Sales" data-id="xi8wkni9l" data-path="components/UserManagement.js">Sales</option>
                  </select>
                </div>
              </div>
              
              <div data-id="j59awubwf" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="sglg7qx68" data-path="components/UserManagement.js">Status</label>
                <div className="flex items-center space-x-4" data-id="ktbd2a3d1" data-path="components/UserManagement.js">
                  <label className="flex items-center space-x-2" data-id="jczidfxq2" data-path="components/UserManagement.js">
                    <input type="radio" name="status" value="active" className="text-[#6200EA]" defaultChecked data-id="9u62rmubt" data-path="components/UserManagement.js" />
                    <span className="text-gray-300" data-id="7hy4zhea7" data-path="components/UserManagement.js">Active</span>
                  </label>
                  <label className="flex items-center space-x-2" data-id="9u246gk6p" data-path="components/UserManagement.js">
                    <input type="radio" name="status" value="inactive" className="text-[#6200EA]" data-id="h1n26llmb" data-path="components/UserManagement.js" />
                    <span className="text-gray-300" data-id="p0zyixnnn" data-path="components/UserManagement.js">Inactive</span>
                  </label>
                </div>
              </div>
              
              <div className="border-t border-gray-800 pt-4" data-id="mk8bjjwpt" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="48z6f8pjy" data-path="components/UserManagement.js">Send User Notification</label>
                <div className="flex items-center space-x-2" data-id="m734vjglg" data-path="components/UserManagement.js">
                  <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" defaultChecked data-id="knpcwno15" data-path="components/UserManagement.js" />
                  <span className="text-gray-300" data-id="19jzzuooq" data-path="components/UserManagement.js">Send welcome email with account details</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6" data-id="56exfpyp6" data-path="components/UserManagement.js">
              <button
              className="px-4 py-2 border border-gray-700 text-white rounded-lg hover:bg-[#252525]"
              onClick={() => setShowAddUserModal(false)} data-id="hi2q28ovt" data-path="components/UserManagement.js">

                Cancel
              </button>
              <button
              className="px-4 py-2 gradient-btn rounded-lg text-white"
              onClick={() => {
                alert('User added successfully!');
                setShowAddUserModal(false);
              }} data-id="rvjsuakni" data-path="components/UserManagement.js">

                Add User
              </button>
            </div>
          </div>
        </div>
      }
      
      {/* Create Role Modal */}
      {showRoleModal &&
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-id="l7jex6sv8" data-path="components/UserManagement.js">
          <div className="bg-[#1E1E1E] rounded-xl p-6 border border-gray-800 w-full max-w-xl" data-id="3ubmne8bf" data-path="components/UserManagement.js">
            <div className="flex justify-between items-center mb-6" data-id="fezg7msvm" data-path="components/UserManagement.js">
              <h3 className="text-xl font-medium text-white" data-id="dlp5mgqrv" data-path="components/UserManagement.js">Create New Role</h3>
              <button
              className="text-gray-400 hover:text-white"
              onClick={() => setShowRoleModal(false)} data-id="tjxukdlko" data-path="components/UserManagement.js">

                <i className="fas fa-times" data-id="ugdlotj7e" data-path="components/UserManagement.js"></i>
              </button>
            </div>
            
            <div className="space-y-4" data-id="3qb4jaq2f" data-path="components/UserManagement.js">
              <div data-id="op89hx4bo" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="maobxezk8" data-path="components/UserManagement.js">Role Name</label>
                <input
                type="text"
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter role name..." data-id="dc07xc5zt" data-path="components/UserManagement.js" />

              </div>
              
              <div data-id="qvgaga3pd" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-1" data-id="2lq2e0eei" data-path="components/UserManagement.js">Description</label>
                <textarea
                className="bg-[#252525] border border-gray-700 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-[#00E5FF]"
                placeholder="Enter role description..."
                rows="2" data-id="8rt8qwnha" data-path="components/UserManagement.js">
              </textarea>
              </div>
              
              <div data-id="1mkg8oxen" data-path="components/UserManagement.js">
                <label className="block text-sm text-gray-400 mb-2" data-id="e7gxvuz0t" data-path="components/UserManagement.js">Permissions</label>
                
                <div className="space-y-4" data-id="h7y5qop2b" data-path="components/UserManagement.js">
                  <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="1z17g17a1" data-path="components/UserManagement.js">
                    <div className="flex items-center justify-between mb-2" data-id="7b1lcs9hn" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="oh6i5uhag" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="z0h85md8q" data-path="components/UserManagement.js" />
                        <span className="text-white font-medium" data-id="coxqbsoug" data-path="components/UserManagement.js">Dashboard Access</span>
                      </label>
                    </div>
                    <p className="text-gray-400 text-sm" data-id="b2cg22ryp" data-path="components/UserManagement.js">Access to view and interact with the dashboard</p>
                  </div>
                  
                  <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="51vhhsjut" data-path="components/UserManagement.js">
                    <div className="flex items-center justify-between mb-2" data-id="k91a1sjhz" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="dntvvxa1z" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="mfayqv3tv" data-path="components/UserManagement.js" />
                        <span className="text-white font-medium" data-id="tj3ispmjg" data-path="components/UserManagement.js">Media Sources</span>
                      </label>
                    </div>
                    <div className="pl-6 space-y-2" data-id="r67567sug" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="lnim5dqc3" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="x4pbqybsp" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="jkl4ic311" data-path="components/UserManagement.js">View media content</span>
                      </label>
                      <label className="flex items-center space-x-2" data-id="ulkaj4vw1" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="eiqyk4jfz" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="tlbri4c21" data-path="components/UserManagement.js">Mark media as important</span>
                      </label>
                      <label className="flex items-center space-x-2" data-id="de1k76dn1" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="k33os5or3" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="8k9gzct7c" data-path="components/UserManagement.js">Add custom data sources</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="93qs9fve8" data-path="components/UserManagement.js">
                    <div className="flex items-center justify-between mb-2" data-id="sjp9kb6fq" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="gxdfq8eyo" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="b14mowt52" data-path="components/UserManagement.js" />
                        <span className="text-white font-medium" data-id="xzpha8i6w" data-path="components/UserManagement.js">Alerts</span>
                      </label>
                    </div>
                    <div className="pl-6 space-y-2" data-id="nkaedxi9f" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="uovgc1t3r" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="zdlnd3xkv" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="xth2zbdin" data-path="components/UserManagement.js">View alerts</span>
                      </label>
                      <label className="flex items-center space-x-2" data-id="xzntgfnlh" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="qh7jhbwl0" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="tm62rus17" data-path="components/UserManagement.js">Create & edit alerts</span>
                      </label>
                      <label className="flex items-center space-x-2" data-id="7s319z5yf" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="yt1x1d1td" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="k3d60wvmy" data-path="components/UserManagement.js">Delete alerts</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="l1cam24ve" data-path="components/UserManagement.js">
                    <div className="flex items-center justify-between mb-2" data-id="mxegggba1" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="t0gepdtjo" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="cmq0bl3he" data-path="components/UserManagement.js" />
                        <span className="text-white font-medium" data-id="bmu56hupb" data-path="components/UserManagement.js">Reports</span>
                      </label>
                    </div>
                    <div className="pl-6 space-y-2" data-id="1qgswxyiu" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="u27q0g2ot" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="h9to9kfof" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="mtshugy08" data-path="components/UserManagement.js">View reports</span>
                      </label>
                      <label className="flex items-center space-x-2" data-id="1btu9yvh2" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" checked data-id="oib7axf2b" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="06y1okw2u" data-path="components/UserManagement.js">Generate reports</span>
                      </label>
                      <label className="flex items-center space-x-2" data-id="fwma6q797" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="m3wpdy8r8" data-path="components/UserManagement.js" />
                        <span className="text-gray-300 text-sm" data-id="su2s0gk08" data-path="components/UserManagement.js">Schedule reports</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-[#252525] rounded-lg p-4 border border-gray-700" data-id="xxo8vpr2j" data-path="components/UserManagement.js">
                    <div className="flex items-center justify-between mb-2" data-id="wt2tzdlko" data-path="components/UserManagement.js">
                      <label className="flex items-center space-x-2" data-id="dz9oxtgbc" data-path="components/UserManagement.js">
                        <input type="checkbox" className="rounded bg-[#252525] border-gray-700 text-[#6200EA]" data-id="hzmr1y3a8" data-path="components/UserManagement.js" />
                        <span className="text-white font-medium" data-id="cuqa1i1ji" data-path="components/UserManagement.js">User Management</span>
                      </label>
                    </div>
                    <p className="text-gray-400 text-sm" data-id="zkt7yuggo" data-path="components/UserManagement.js">Ability to manage users and permissions</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6" data-id="p1al9ic69" data-path="components/UserManagement.js">
              <button
              className="px-4 py-2 border border-gray-700 text-white rounded-lg hover:bg-[#252525]"
              onClick={() => setShowRoleModal(false)} data-id="ege2i1wmb" data-path="components/UserManagement.js">

                Cancel
              </button>
              <button
              className="px-4 py-2 gradient-btn rounded-lg text-white"
              onClick={() => {
                alert('Role created successfully!');
                setShowRoleModal(false);
              }} data-id="ooudy0pi8" data-path="components/UserManagement.js">

                Create Role
              </button>
            </div>
          </div>
        </div>
      }
    </div>);

}