import { HanukkahPreview } from './home/HanukkahPreview'
import { ScenePreview } from './home/ScenePreview'

/** Version A: a sky-blue hero. The game is one big framed picture with a play button. */
export default function Home() {
  return (
    <div className="fixed inset-0 overflow-y-auto bg-gradient-to-b from-[#8ed0f0] via-[#cdeefa] to-[#fff4d6] text-[#3a2a1d]">
      <main className="mx-auto flex min-h-full max-w-5xl flex-col items-center gap-10 px-6 py-10">
        <header className="flex items-center gap-4">
          <span className="text-5xl">☀️</span>
          <h1 lang="he" dir="rtl" className="font-[Heebo] text-6xl font-extrabold tracking-tight text-white [text-shadow:0_4px_0_#3a6f8f]">
            שַׁעֲשֻׁעָי
          </h1>
        </header>

        <a
          href="#/sukkah"
          className="group relative block w-full overflow-hidden rounded-[36px] bg-white shadow-[0_24px_60px_rgba(30,70,100,.35)] ring-8 ring-white/60 transition hover:-translate-y-1"
        >
          <ScenePreview />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent p-6 pt-16">
            <span className="text-4xl font-extrabold text-white">Build a Sukkah</span>
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-emerald-500 text-4xl text-white shadow-lg ring-4 ring-white transition group-hover:scale-110">
              ▶
            </span>
          </div>
        </a>

        <a
          href="#/hanukkah"
          className="group relative block w-full overflow-hidden rounded-[36px] bg-white shadow-[0_24px_60px_rgba(30,70,100,.35)] ring-8 ring-white/60 transition hover:-translate-y-1"
        >
          <HanukkahPreview />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent p-6 pt-16">
            <span className="text-4xl font-extrabold text-white">Light the Menorah</span>
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-amber-500 text-4xl text-white shadow-lg ring-4 ring-white transition group-hover:scale-110">
              ▶
            </span>
          </div>
        </a>

        <section className="grid w-full grid-cols-2 gap-6">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="grid aspect-[2/1] place-items-center rounded-[28px] border-4 border-dashed border-white/80 bg-white/30 text-4xl font-bold text-white/90"
            >
              ?
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
