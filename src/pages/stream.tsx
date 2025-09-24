import Layout from "@/components/Layout";
import { urbanist, satoshi } from '@/components/fonts';

export default function Stream() {
  return (
    <Layout>
      <section className="w-[90%]">
        <div className="pt-[12vh] pb-[2vh] relative">
          <h1 className={`text-3xl text-[#333333] mb-5 ${urbanist.className}`}>Stream of Thought</h1>
          <p className={`absolute bottom-0 right-0 bg-[#F5F4F4] rounded-lg p-1 text-[10px] text-[#000000] ${urbanist.className}`}>Filter by</p>
        </div>

        <div className="bg-[#4C9A8C]/20 h-[74vh] p-5 w-full rounded-xl flex gap-2 mt-2">

          <div className="bg-transparent flex flex-col gap-2 w-[25%]">
            <div className="bg-[#ffffff] w-full h-[40%]">
              <p className={`text-4xl font-light px-[3%] py-[5%] ${urbanist.className}`}>Make A New Entry</p>
            </div>
            <div className="bg-[#ffffff] w-full h-[60%]"></div>
          </div>

          <div className="bg-transparent flex flex-col gap-2 w-[25%]">
            <div className="bg-[#ffffff] w-full h-[60%]"></div>
            <div className="bg-[#ffffff] w-full h-[40%]"></div>
          </div>

          <div className="bg-transparent flex flex-col gap-2 w-[25%]">
            <div className="bg-[#ffffff] w-full h-[40%]"></div>
            <div className="bg-[#ffffff] w-full h-[60%]"></div>
          </div>

          <div className="bg-transparent flex flex-col w-[25%]">
            <div className="bg-[#ffffff] w-full h-[85%]"></div>
            <div className="bg-transparent w-full h-[15%] flex">
              <div className="bg-[#ffffff] w-[70%] h-full"></div>
              <div className="bg-[#ffffff] w-[30%] mt-2 ml-2 rounded-lg flex justify-center items-center">
                <p className={`text-[10px] ${satoshi.className}`}>See More</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </Layout>
  );
}
