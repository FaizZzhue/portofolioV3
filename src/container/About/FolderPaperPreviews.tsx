import Image from "next/image";
import { PROFILE } from "@/constants/profile";

const AVATAR_SRC = PROFILE.avatarPath ?? PROFILE.logoPath;

export const CvPaperPreview = () => (
  <div className="flex h-full w-full flex-col bg-white p-2 text-left text-[#1a1a2e]">
    <div className="flex items-center gap-1.5 border-b border-[#fce7f3] pb-1.5">
      <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#fdf2f8] ring-1 ring-[#ec4899]/40">
        <Image src={AVATAR_SRC} alt="CV avatar" fill sizes="24px" className="object-cover object-top" />
      </div>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[7px] font-extrabold text-[#1a1a2e]">Achmad Faiz Y. R.</p>
        <p className="truncate text-[5.5px] font-semibold text-[#be185d]">Full-Stack Developer</p>
      </div>
      <span className="ml-auto rounded bg-[#be185d] px-1 py-0.5 text-[5px] font-bold text-white">CV</span>
    </div>

    <div className="mt-1.5 grid flex-1 grid-cols-12 gap-1.5">
      <div className="col-span-5 space-y-1 border-r border-[#fce7f3] pr-1">
        <p className="text-[5px] font-bold uppercase tracking-wider text-[#be185d]">Skills</p>
        <div className="flex flex-wrap gap-0.5">
          {["Next", "React", "TS", "Node"].map((skill) => (
            <span key={skill} className="rounded bg-[#fdf2f8] px-1 py-0.5 text-[4.5px] font-semibold text-[#be185d]">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="col-span-7 space-y-1">
        <p className="text-[5px] font-bold uppercase tracking-wider text-[#be185d]">Experience</p>
        <div className="space-y-0.5">
          <div className="h-1 w-full rounded-full bg-[#1a1a2e]/20" />
          <div className="h-1 w-4/5 rounded-full bg-[#1a1a2e]/12" />
          <div className="h-1 w-5/6 rounded-full bg-[#ec4899]/25" />
          <div className="h-1 w-3/4 rounded-full bg-[#1a1a2e]/12" />
        </div>
      </div>
    </div>
  </div>
);

export const GithubPaperPreview = () => (
  <div className="flex h-full w-full flex-col bg-[#0d1117] p-2 text-left text-white">
    <div className="flex items-center gap-1.5 border-b border-white/10 pb-1.5">
      <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#161b22] ring-1 ring-white/25">
        <Image src={AVATAR_SRC} alt="GitHub avatar" fill sizes="24px" className="object-cover object-top" />
      </div>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[6.5px] font-bold text-white">FaizZzhue</p>
        <p className="truncate text-[5px] text-[#8b949e]">github.com/FaizZzhue</p>
      </div>
    </div>

    <div className="mt-1.5 grid grid-cols-2 gap-1">
      <div className="rounded border border-white/15 bg-[#161b22] p-1">
        <p className="truncate text-[5px] font-semibold text-[#58a6ff]">portofolioV3</p>
        <span className="mt-0.5 inline-flex items-center gap-0.5 text-[4.5px] text-[#8b949e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3178c6]" /> TS
        </span>
      </div>
      <div className="rounded border border-white/15 bg-[#161b22] p-1">
        <p className="truncate text-[5px] font-semibold text-[#58a6ff]">skills</p>
        <span className="mt-0.5 inline-flex items-center gap-0.5 text-[4.5px] text-[#8b949e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ec4899]" /> PADS
        </span>
      </div>
    </div>

    <div className="mt-auto flex items-center justify-between pt-1">
      <div className="flex gap-0.5">
        {["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353", "#26a641"].map((tone, i) => (
          <span key={i} style={{ backgroundColor: tone }} className="h-1.5 w-1.5 rounded-[1px]" />
        ))}
      </div>
      <span className="text-[5px] font-bold tracking-wider text-white/80 uppercase">GitHub</span>
    </div>
  </div>
);

export const LinkedinPaperPreview = () => (
  <div className="flex h-full w-full flex-col overflow-hidden bg-white text-left text-[#1a1a2e]">
    <div className="h-5 w-full bg-gradient-to-r from-[#0a66c2] via-[#1d4ed8] to-[#be185d]" />

    <div className="relative flex flex-1 flex-col px-2 pb-1.5">
      <div className="relative -mt-3 h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-[#fdf2f8] shadow-xs">
        <Image src={AVATAR_SRC} alt="LinkedIn avatar" fill sizes="28px" className="object-cover object-top" />
      </div>

      <p className="mt-0.5 truncate text-[6.5px] font-extrabold text-[#1a1a2e]">Achmad Faiz Yudha R.</p>
      <p className="truncate text-[5px] font-medium text-[#6b7280]">Full-Stack Web Dev · UMDP</p>

      <div className="mt-auto flex items-center justify-between pt-1">
        <span className="rounded-full bg-[#e8f3ff] px-1.5 py-0.5 text-[4.5px] font-bold text-[#0a66c2]">
          Open to work
        </span>
        <span className="rounded bg-[#0a66c2] px-1 py-0.5 text-[5px] font-extrabold text-white">in</span>
      </div>
    </div>
  </div>
);
