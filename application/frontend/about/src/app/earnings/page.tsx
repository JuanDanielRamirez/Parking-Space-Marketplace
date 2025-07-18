import Image from "next/image"
export default function Earnings(){
    return(
 <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
             <div className="text-center">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Earnings</h1>
                    <Image
                    src="/images/earnings.png"
                     alt={"earnings"}        
                     width={400}           
                     height = {300}
                     className="mx-auto mt-4"
                    />
        </div>
    </div>
  );

}