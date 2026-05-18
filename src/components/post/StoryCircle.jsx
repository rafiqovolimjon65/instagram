export default function StoryCircle({ story, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 flex-shrink-0"
    >
      <div
        className={`p-[2px] rounded-full ${
          story.seen
            ? 'bg-[#333]'
            : 'story-gradient'
        }`}
      >
        <div className="bg-black p-[2px] rounded-full">
          <img
            src={story.avatar}
            alt={story.username}
            className="w-14 h-14 rounded-full object-cover"
          />
        </div>
      </div>
      <span className="text-white text-xs truncate w-16 text-center">
        {story.username}
      </span>
    </button>
  )
}
