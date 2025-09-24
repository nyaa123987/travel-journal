import Layout from "@/components/Layout";
import Image from 'next/image';
import { urbanist, satoshi } from '@/components/fonts';

export default function Glimpses() {
  return (
    <Layout>
        <div className="mt-[10vh] px-[8%]">
            <div className="pb-4 pl-37">
                <h1 className={`text-3xl text-[#333333] ${urbanist.className}`}>Glimpses</h1>
                <p className={`${satoshi.className}`}>Your standout entries, at a glance.</p>
            </div>

            <div className="flex items-center gap-5">
                <p className={`w-[18%] text-[13px] ${satoshi.className}`}>Interesting things to do away on  your trip, <span className="font-bold">let&apos;s  make  more   memories!</span></p>
                
                <div className="bg-[#FF6F61] w-[32%] h-[70vh] flex flex-col justify-start shadow-2xl">
                    <div className="relative bg-[#ffffff] w-full h-[40vh] p-1">
                        <Image src="/images/hero-sunset.jpg" alt="Walk way" width={300} height={10} className="overflow-hidden h-[43vh] w-full object-cover" />

                        <button className="absolute top-3 left-3 flex items-center gap-1.5 px-1 py-0.5 rounded-lg bg-[#EDE6E6]/20 backdrop-blur-md border border-white/30 shadow-md text-white text-[12px] font-light">
                            <span className="text-sm">😊</span>
                            <span className={`text-[#ffffff] ${satoshi.className}`}>Mood</span>
                        </button>

                        <button className="absolute top-3 right-3 flex items-center gap-1.5 px-1 py-0.5 rounded-lg bg-[#EDE6E6]/20 backdrop-blur-md border border-white/30 shadow-md text-white text-[12px] font-light">
                            <span className="text-sm">🌙</span>
                            <span className={`text-[#ffffff] ${satoshi.className}`}>28°C</span>
                        </button>
                    </div>

                    <div className="w-full h-[10vh] bg-[white]"></div>
                    <div className="bg-[#FF6F61] leading-relaxed">
                        <p className="p-2 text-sm text-[#333333]">Lorem   ipsum  monag  tougen  mus  mut
 vim  tomatik  nood  mellt  haghn  butin  
jum  jum put  put  makin  tuk I  ma  reitd </p>
                    </div>
                </div>

                <div className="bg-[#FF6F61] w-[32%] h-[70vh]">
                    <div className="relative bg-[#ffffff] w-full h-[40vh] p-1">
                        <Image src="/images/hero-sunset.jpg" alt="Walk way" width={300} height={10} className="overflow-hidden h-[43vh] w-full object-cover" />

                        <button className="absolute top-3 left-3 flex items-center gap-1.5 px-1 py-0.5 rounded-lg bg-[#EDE6E6]/20 backdrop-blur-md border border-white/30 shadow-md text-white text-[12px] font-light">
                            <span className="text-sm">😊</span>
                            <span className={`text-[#ffffff] ${satoshi.className}`}>Mood</span>
                        </button>

                        <button className="absolute top-3 right-3 flex items-center gap-1.5 px-1 py-0.5 rounded-lg bg-[#EDE6E6]/20 backdrop-blur-md border border-white/30 shadow-md text-white text-[12px] font-light">
                            <span className="text-sm">🌙</span>
                            <span className={`text-[#ffffff] ${satoshi.className}`}>28°C</span>
                        </button>
                    </div>

                    <div className="w-full h-[10vh] bg-[white]"></div>
                    <div className="bg-[#FF6F61] w-full h-[10vh]">
                        <p className="p-2 text-sm text-[#333333]">Lorem   ipsum  monag  tougen  mus  mut
 vim  tomatik  nood  mellt  haghn  butin  
jum  jum put  put  makin  tuk I  ma  reitd </p>
                    </div>
                </div>

                <div className="bg-[#FF6F61] w-[32%] h-[70vh]">
                    <div className="relative bg-[#ffffff] w-full h-[40vh] p-1">
                        <Image src="/images/hero-sunset.jpg" alt="Walk way" width={300} height={10} className="overflow-hidden h-[43vh] w-full object-cover" />

                        <button className="absolute top-3 left-3 flex items-center gap-1.5 px-1 py-0.5 rounded-lg bg-[#EDE6E6]/20 backdrop-blur-md border border-white/30 shadow-md text-white text-[12px] font-light">
                            <span className="text-sm">😊</span>
                            <span className={`text-[#ffffff] ${satoshi.className}`}>Mood</span>
                        </button>

                        <button className="absolute top-3 right-3 flex items-center gap-1.5 px-1 py-0.5 rounded-lg bg-[#EDE6E6]/20 backdrop-blur-md border border-white/30 shadow-md text-white text-[12px] font-light">
                            <span className="text-sm">🌙</span>
                            <span className={`text-[#ffffff] ${satoshi.className}`}>28°C</span>
                        </button>
                    </div>

                    <div className="w-full h-[10vh] bg-[white]"></div>
                    <div className="bg-[#FF6F61] w-full h-[10vh]">
                        <p className="p-2 text-sm text-[#333333]">Lorem   ipsum  monag  tougen  mus  mut
 vim  tomatik  nood  mellt  haghn  butin  
jum  jum put  put  makin  tuk I  ma  reitd </p>
                    </div>
                </div>

                <p className={`w-[18.7%] text-[13px] ${satoshi.className}`}>Find  your  mood,  find  your  “where”,  it&apos;s  <span className="font-bold">where  you  need  to  be.</span></p>
            </div>
        </div>        
    </Layout>
  );
}
