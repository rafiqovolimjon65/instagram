import { useState } from 'react'
import { useApp } from '../context/AppContext'
import StoryCircle from '../components/post/StoryCircle'
import PostCard from '../components/post/PostCard'
import StoryModal from '../components/modals/StoryModal'
import SuggestedUsers from '../components/widgets/SuggestedUsers'

export default function Home() {
  const { state } = useApp()
  const [activeStory, setActiveStory] = useState(null)

  return (
    <div className="flex justify-center gap-8 pt-4 pb-20 lg:pb-4 px-4 lg:px-8 lg:pl-8">
      {/* Feed */}
      <div className="w-full max-w-[470px]">
        {/* Stories */}
        <div className="flex gap-4 overflow-x-auto px-3 pb-4 scrollbar-hide border-b border-[#262626] mb-4">
          {/* My story */}
          <button className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="relative">
              <img
                src={state.currentUser.avatar}
                alt="my story"
                className="w-14 h-14 rounded-full object-cover border-2 border-[#262626]"
              />
              <div className="absolute bottom-0 right-0 bg-[#0095f6] rounded-full w-5 h-5 flex items-center justify-center border-2 border-black">
                <span className="text-white text-xs font-bold leading-none">+</span>
              </div>
            </div>
            <span className="text-white text-xs">Sizning</span>
          </button>

          {state.stories.map(story => (
            <StoryCircle
              key={story.id}
              story={story}
              onClick={() => setActiveStory(story)}
            />
          ))}
        </div>

        {/* Posts */}
        <div>
          {state.posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Sidebar widgets (desktop only) */}
      <div className="hidden xl:block w-80 pt-4 flex-shrink-0">
        <SuggestedUsers />
      </div>

      {activeStory && (
        <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />
      )}
    </div>
  )
}
