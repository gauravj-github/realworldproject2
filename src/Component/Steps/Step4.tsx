import { Check } from "lucide-react";
const Step4 = () => {
  return (
    <div className=" p-6  bg-green-100 rounded-2xl shadow-md max-w-lg ">
      {/* Icon */}
      <div className="flex gap-4 items-center"><div className="w-15 h-10 flex items-center justify-center bg-green-600 rounded-full">
        <Check className="w-6 h-6 text-white" />
      </div>

 
        <h1 className="text-3xl font-bold ">
          The request has been submitted successfully!
        </h1></div>
<p className="mt-10">100001056</p>
<span className="text-gray-500 text-sm">Acknowledgement Number</span>
<div className="border-1 border-gray-300 my-4"></div>
<div className="flex justify-between  text-center">
  <p>REQUEST STATUS</p> 
  <p className="bg-blue-100 rounded-xl p-1">Approval Pending</p>
</div>
     
    </div>
  )
}

export default Step4