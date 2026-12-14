import Image from "next/image";

export default function Header() {
    return (
        <header className="absolute font-roobert flex h-16 w-full items-center justify-between px-8">
            <div className="flex items-center gap-4 text-[14px]">

                <span className="font-semibold">
                    SKINSTRIC
                </span>

                <div className="flex items-center text-black opacity-60">
                    <div className="relative border-[1.5px] h-[17px] rounded-[3px] px-2 overflow-visible z-1 flex flex-row">
                        <div className="absolute bg-white z-2 w-[53px] h-5 self-center left-1/2 -translate-x-1/2" />
                            <span className="font-bold z-3 self-center">INTRO</span>
                    </div>
                </div>

            </div>
            <div className="absolute flex justify-center tracking-tight bg-gray-900 text-[12px] p-2 right-0 m-8 text-white w-[107px] h-[36px]">
                <div className="items-center font-semibold scale-x-[0.95] scale-y-[1.05] translate-y-[1px] select-none">
                    ENTER CODE
                </div>
            </div>
        </header>
    );
}