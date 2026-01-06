export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white">
      <nav className="bg-blue-700 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Story Tracker</h1>
          <div className="space-x-4">
            <a href="/login" className="hover:underline">Log In</a>
            <a href="/signup" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100">
              Sign Up
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold mb-6">Track News Stories</h2>
        <p className="text-xl mb-8">
          See how major outlets cover the same story from different angles.
        </p>
        <a 
          href="/signup" 
          className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100"
        >
          Get Started Free
        </a>
      </div>
    </div>
  );
}