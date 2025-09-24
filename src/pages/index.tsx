import Layout from "@/components/Layout";
import Image from "next/image";
import { satoshi, urbanist, cormorantGaramond } from '@/components/fonts';

export default function Home() {
  return (
    <Layout>
        {/* Left Section */}
        <div className="mr-[100px]">
          <p className={`text-sm text-[#333333] mb-4 ${satoshi.className}`}>
            Every trip, every memory, all in one place.
          </p>
          <h1 className={`text-4xl font-semibold leading-tight text-[#333333] mb-6 w-[90%] ${urbanist.className}`}>
            Welcome back, Nyasha, <br /> ready to add today’s story?
          </h1>

          <div className="flex flex-col items-end
          ">
            <div className="flex gap-4 mb-6">
              <button className={`bg-[#4C9A8C]/75 text-[#ffffff] px-2 py-2 rounded-xl shadow hover:shadow-md text-[12px] ${satoshi.className}`}>
                Start New Entry
              </button>
              <button className={`bg-[#4C9A8C]/35 text-[#333333] px-2 py-2 rounded-xl shadow hover:shadow-md text-[12px] ${satoshi.className}`}>
                Continue Diary
              </button>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-white opacity-85 px-2 py-1 rounded-xl shadow text-[12px]">
                <span className={`text-[#333333] px-1 py-0.5 rounded ${satoshi.className}`}>📅</span>
                Sun, Aug 17
              </div>
              <div className={`flex items-center gap-2 bg-white opacity-85 px-2 py-1 rounded-xl shadow text-[12px] text-[#333333] ${satoshi.className}`}>
                ☀️ 28°C
              </div>
            </div>
          </div>

        </div>

        {/* Right section */}
        <div className="flex w-[50%] gap-8 pt-[15vh] align-top">
          <div className="h-[75vh] w-[40%] bg-[#FF6F61] flex flex-col justify-between overflow-hidden">
            <p className={`text-white px-[16px] pt-[25px] pb-[40px] text-[20px] leading-snug ${cormorantGaramond.className}`}>Some memories breathe through pictures, painted in light and color. </p>
            <div className="flex flex-col justify-center overflow-hidden h-[60vh]">
              <Image src="/images/hero-sunset.jpg" alt="Sunset" width={300} height={10} />
            </div>
          </div>


          <div className="h-[75vh] w-[40%] bg-[#FF6F61] overflow-hidden">

            <div className="w-full h-[20vh] flex flex-col justify-center overflow-hidden">
              <Image src="/images/hero-woman.jpg" alt="Woman travelling" width={300} height={8} className="mb-[30px]" />
            </div>

            <div className="w-full h-[5vh]"></div>

            <div className="w-full h-[25vh] flex flex-col justify-center overflow-hidden">
              <Image src="/images/hero-mountain.jpg" alt="Mountains" width={300} height={10} />
            </div>

            <div className="w-full h-[20vh] text-white">
              <p className={`pt-[25px] pb-[40px] px-[16px] text-[20px] leading-snug ${cormorantGaramond.className}`}>While others wait to be remembered in your own handwriting.... </p>
            </div>
          </div>
        </div>
    </Layout>
  );
}
