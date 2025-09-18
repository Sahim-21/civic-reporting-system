export default function MobileTestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Mobile Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">CivicReport</h1>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Content */}
      <main className="px-4 py-6">
        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-blue-600 text-white p-4 rounded-xl shadow-sm hover:bg-blue-700 transition-colors">
              <div className="text-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="text-white text-sm">+</span>
                </div>
                <span className="text-sm font-medium">Report Issue</span>
              </div>
            </button>
            <button className="bg-green-600 text-white p-4 rounded-xl shadow-sm hover:bg-green-700 transition-colors">
              <div className="text-center">
                <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="text-white text-sm">📋</span>
                </div>
                <span className="text-sm font-medium">My Reports</span>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Recent Reports</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">Pothole on Main Street</h3>
                  <p className="text-xs text-gray-600 mt-1">Reported 2 hours ago</p>
                </div>
                <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">In Progress</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 text-sm">Broken Streetlight</h3>
                  <p className="text-xs text-gray-600 mt-1">Reported yesterday</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Resolved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Report Categories</h2>
          <div className="grid grid-cols-3 gap-3">
            <button className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="text-center">
                <div className="text-2xl mb-1">🚧</div>
                <span className="text-xs text-gray-700">Roads</span>
              </div>
            </button>
            <button className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="text-center">
                <div className="text-2xl mb-1">💡</div>
                <span className="text-xs text-gray-700">Lighting</span>
              </div>
            </button>
            <button className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="text-center">
                <div className="text-2xl mb-1">🗑️</div>
                <span className="text-xs text-gray-700">Waste</span>
              </div>
            </button>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="font-semibold text-red-900 text-sm mb-2">Emergency?</h3>
          <p className="text-red-700 text-xs mb-3">For urgent issues requiring immediate attention</p>
          <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors w-full">
            Call Emergency Services
          </button>
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          <button className="flex flex-col items-center py-2 px-3">
            <div className="w-6 h-6 bg-blue-600 rounded mb-1"></div>
            <span className="text-xs text-blue-600 font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center py-2 px-3">
            <div className="w-6 h-6 bg-gray-400 rounded mb-1"></div>
            <span className="text-xs text-gray-500">Reports</span>
          </button>
          <button className="flex flex-col items-center py-2 px-3">
            <div className="w-6 h-6 bg-gray-400 rounded mb-1"></div>
            <span className="text-xs text-gray-500">Map</span>
          </button>
          <button className="flex flex-col items-center py-2 px-3">
            <div className="w-6 h-6 bg-gray-400 rounded mb-1"></div>
            <span className="text-xs text-gray-500">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
