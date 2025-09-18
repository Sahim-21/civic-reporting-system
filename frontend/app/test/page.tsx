export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">CivicReport Mobile Test</h1>

        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-blue-900 mb-2">Report an Issue</h2>
            <p className="text-blue-700 text-sm">Quick access to report civic issues in your community</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-green-900 mb-2">Track Reports</h2>
            <p className="text-green-700 text-sm">Monitor the status of your submitted reports</p>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-orange-900 mb-2">Community Updates</h2>
            <p className="text-orange-700 text-sm">Stay informed about local civic improvements</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
            New Report
          </button>
          <button className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors">
            View All
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">Mobile-optimized civic reporting interface</p>
        </div>
      </div>
    </div>
  )
}
