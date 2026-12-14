import DottedBorderBox from "@/components/ui/DottedBorderBox";

export default function Home() {
    return (
        <main className="relative min-h-dvh w-full overflow-hidden font-roobert">

            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <DottedBorderBox
                    className="size-[min(48dvh,60dvw)] shrink-0 aspect-square rotate-45"
                    spacing={8}
                    dotSize={2.5}
                    color="#999999"
                    radius={0}
                />
            </div>

            <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2">
                <DottedBorderBox
                    className="size-[min(48dvh,60dvw)] shrink-0 aspect-square rotate-45"
                    spacing={8}
                    dotSize={2.5}
                    color="#999999"
                    radius={0}
                />
            </div>

            <h1 className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              font-normal
              text-[6.6667vw]
              leading-[0.9375]
              tracking-[-0.07em]
              text-center
              text-[#1A1B1C]
              select-none
          ">
              Sophisticated<br />
              skincare
          </h1>

          <h4 className="
            absolute
            left-0
            bottom-0
            p-8
            font-medium
            text-[14px]
            text-gray-700
            leading-6
            select-none
            ">
            SKINSTRIC DEVELOPED AN A.I. THAT CREATES A<br/>HIGHLY-PERSONALIZED ROUTINE TAILORED TO<br/>WHAT YOUR SKIN NEEDS.
          </h4>

          <div className="absolute left-13 h-full items-center flex flex-row select-none">
            <div className="flex flex-row items-center gap-5">
              <div className="size-8 border border-black rotate-45 flex items-center justify-center">
                <div className="
                    w-0 h-0
                    border-t-[5px] border-t-transparent
                    border-b-[5px] border-b-transparent
                    border-r-[8px] border-l-black
                    -rotate-45
                " />
              </div>
              <div className="text-gray-500 tracking-tight font-semibold text-[12.5px]">
                DISCOVER A.I.
              </div>
            </div>
          </div>

          <div className="absolute right-13 h-full items-center flex flex-row select-none">
            <div className="flex flex-row items-center gap-5">
                <div className="text-gray-500 tracking-tight font-semibold text-[12.5px]">
                  TAKE TEST
                </div>
              <div className="size-8 border border-black rotate-45 flex items-center justify-center">
                <div className="
                    w-0 h-0
                    border-t-[5px] border-t-transparent
                    border-b-[5px] border-b-transparent
                    border-l-[8px] border-l-black
                    -rotate-45
                " />
            </div>
            </div>
          </div>
        </main>
    );
}