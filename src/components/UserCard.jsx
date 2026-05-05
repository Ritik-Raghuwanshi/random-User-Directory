function UserCard({ user, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-[#1e1e2e] border border-white/5 rounded-2xl p-5 flex flex-col items-center text-center gap-3 cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
    >
      {/* Avatar */}
      <div className="relative">
        <img src={user.picture.medium} className="w-16 h-16 rounded-full ring-2 ring-indigo-500/40" />
        <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-[#1e1e2e] ${user.gender === 'male' ? 'bg-blue-400' : 'bg-pink-400'}`} />
      </div>

      {/* Name */}
      <div>
        <p className="font-semibold text-white text-sm">
          {user.name.title} {user.name.first} {user.name.last}
        </p>
        <span className="text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 px-2 py-0.5 rounded-full inline-block mt-1">
          {user.location.country}
        </span>
      </div>

      {/* Info */}
      <div className="w-full space-y-1.5 text-left">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="text-indigo-400">✉</span>
          <span className="truncate">{user.email}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="text-indigo-400">📞</span>
          <span>{user.phone}</span>
        </div>
      </div>

      <button className="w-full mt-1 py-2 rounded-xl text-xs font-medium text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all">
        View Profile
      </button>
    </div>
  )
}

export default UserCard