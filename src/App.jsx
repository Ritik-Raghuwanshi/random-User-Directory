import { useEffect, useState } from 'react'
import { fetchUser } from './api/randomUser.js'
import UserCard from './components/UserCard.jsx'
import Popup from './components/Popup.jsx'

function App() {
  const [users, setUsers] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedUser, setSelectedUser] = useState(null)
  const PER_PAGE = 9

  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUser(1, 45)
      setUsers(data)
    }
    loadUsers()
  }, [])

  const totalPages = Math.ceil(users.length / PER_PAGE)
  const start = (currentPage - 1) * PER_PAGE
  const currentUsers = users.slice(start, start + PER_PAGE)

  return (
    <div className="min-h-screen bg-[#0f0f13] text-white">

      {/* Header */}
      <div className="sticky top-0 z-10 px-8 py-5 bg-[#0f0f13]/90 backdrop-blur border-b border-white/5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">User <span className="text-indigo-400">Directory</span></h1>
            <p className="text-xs text-gray-500 mt-0.5">Browse and explore user profiles</p>
          </div>
          <span className="text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-3 py-1.5 rounded-full">
            {users.length} Users
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-8 py-8">
        <div className="grid grid-cols-3 gap-5">
          {currentUsers.map((user) => (
            <UserCard
              key={user.login.uuid}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            onClick={() => setCurrentPage(p => p - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-lg text-sm text-gray-400 disabled:opacity-30 hover:bg-white/5"
          >←</button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-all
                ${page === currentPage
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-500 hover:bg-white/5'}`}
            >{page}</button>
          ))}

          <button
            onClick={() => setCurrentPage(p => p + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-lg text-sm text-gray-400 disabled:opacity-30 hover:bg-white/5"
          >→</button>
        </div>
      </div>

      {/* Popup */}
      {selectedUser && (
        <Popup user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  )
}

export default App