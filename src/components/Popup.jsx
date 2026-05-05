function Popup({ user, onClose }) {
  const dob = new Date(user.dob.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  const reg = new Date(user.registered.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm "
      onClick={onClose}
    >
      <div
        className="bg-[#1a1a2e] border border-white/8 rounded-2xl w-full max-w-lg mx-4 max-h-[80vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Section */}
        <div className="relative p-7 pb-0 bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"
          >✕</button>

          <div className="flex items-center gap-4 pb-6 border-b border-white/8">
            <div className="relative flex-shrink-0">
              <img src={user.picture.large} className="w-20 h-20 rounded-2xl ring-2 ring-indigo-500/50" />
              <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-[#1a1a2e] ${user.gender === 'male' ? 'bg-blue-400' : 'bg-pink-400'}`} />
            </div>
            <div>
              <p className="text-lg font-semibold text-white">
                {user.name.title} {user.name.first} {user.name.last}
              </p>
              <p className="text-xs text-indigo-400 mt-1">@{user.login.username}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                {[user.nat, user.gender, `Age ${user.dob.age}`].map(tag => (
                  <span key={tag} className="text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Info Rows */}
         <div className="custom-scroll px-7 py-4 overflow-y-auto max-h-90">
    {[
      ['✉', 'Email', user.email],
      ['📞', 'Phone', user.phone],
      ['📱', 'Cell', user.cell],
      ['📍', 'Address', `${user.location.street.number} ${user.location.street.name}, ${user.location.city}`],
      ['🏙', 'State / Country', `${user.location.state}, ${user.location.country} — ${user.location.postcode}`],
      ['🕐', 'Timezone', `${user.location.timezone.offset} — ${user.location.timezone.description}`],
      ['🎂', 'Date of Birth', dob],
      ['📅', 'Registered', `${reg} (${user.registered.age} yrs ago)`],
    ].map(([icon, label, value]) => (
      <div key={label} className="flex items-center gap-3 py-3 border-b border-white/5">
        <span className="text-base w-6 text-center">{icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
          <p className="text-sm text-gray-200 mt-0.5 truncate">{value}</p>
        </div>
      </div>
    ))}
  </div>
      </div>
    </div>
  )
}

export default Popup