import MainLayout from './components/layout/MainLayout'

function App() {
  return (
    <MainLayout>
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold mb-6">
          Asia-Pacific Public Affairs Platform
        </h1>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          A modern interactive platform focused on regional affairs,
          elections, and international cooperation in the Asia-Pacific region.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="glass p-6 text-left">
            <h3 className="text-lg font-semibold mb-3">Regional Map</h3>
            <p className="text-gray-300 text-sm">
              Interactive map showing elections, events, and regional relationships across Asia-Pacific.
            </p>
          </div>

          <div className="glass p-6 text-left">
            <h3 className="text-lg font-semibold mb-3">Timeline</h3>
            <p className="text-gray-300 text-sm">
              Cinematic timeline of elections, summits, and policy developments.
            </p>
          </div>

          <div className="glass p-6 text-left">
            <h3 className="text-lg font-semibold mb-3">Discussions</h3>
            <p className="text-gray-300 text-sm">
              Anonymous community discussions about regional affairs and government policies.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default App