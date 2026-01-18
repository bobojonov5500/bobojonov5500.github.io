import { timelineItems } from "../constants/data"

export const Timeline = () => {
  return (
    <div className="mt-10">
      {/* title */}
      <div>
        <h3>Work History</h3>
        <p>Below you will find a summary of my past employment
          experience additionally.if you require. you can <a className="underline hover:text-emerald-600" href="https://facebook.com"> Download my resume  </a>
        </p>
      </div>

      {/* wrapper */}
      <div className="mt-5 space-y-10 border-l border-zinc-200 dark:border-zinc-800">
        {timelineItems.map((item) => (
          <div key={item.id} className="space-y-4 pl-7 relative">
            <div className="absolute -left-2.5 top-1.5 bg-emerald-700/40 size-5 rounded-full flex items-center justify-center animate-pulse">
              <span className="size-2.5 bg-emerald-600 rounded-full block" />
            </div>
            <h3>{item.title}</h3>
            <div className="flex items-center flex-wrap divide-x divide-zinc-700 gap-4">
              {item.list.map((list, index) => (
                <p className="pr-3.5" key={index}>{list}</p>
              ))}
            </div>
            <p>{item.time}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
