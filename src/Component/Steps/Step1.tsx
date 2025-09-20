import { Field, ErrorMessage } from "formik";

const Step1 = () => {
  return (
  <div className="grid grid-cols-2 gap-5">
    
  <div className="flex flex-col">
    <span className="font-bold text-2xl mb-5">DDO Modification</span>
      {/* <label className="">DDO Modification</label> */}
      <Field
        type="text"
        name="username"
        placeholder="Enter DDO Registration Number"
        className="border-2 rounded-3xl px-3 py-6 outline-none border-gray-400  w-full"
      />
      <label></label>
      <ErrorMessage
        name="username"
        component="div"
        className="text-red-500 text-sm"
      />
    </div>
    </div>
  );
};

export default Step1;
