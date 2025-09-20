import { Field, ErrorMessage } from "formik";

const Step2 = () => {
    const fields = [
    { name: "ddoReg1", label: "DDO Reg.No." },
    { name: "ddoReg2", label: "DDO Code" },
    { name: "ddoReg3", label: "DDO Office" },
    { name: "ddoReg4", label: "DDO Department" },
    { name: "ddoReg5", label: "DDO Ministry Name" },
  ];
  const contactFields = [
  { name: "Authorized", placeholder: "Enter Authorized Person’s Designation" },
  { name: "PAORegNo", placeholder: "Enter E" },
  { name: "EntityId", placeholder: "Enter P"}
];
  return (
  <>
   <span className="font-bold text-2xl flex mb-8">DDO Modification Form</span>

{/* --- DDO Details --- */}
<p className="font-semibold mb-5">DDO Detail</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
  {fields.map((field) => (
    <div key={field.name} className="flex flex-col">
      <Field
        type="text"
        name={field.name}
        placeholder={field.label}
        className="px-3 py-6 outline-none border-gray-400 rounded-3xl border-2 w-full"
      />
      <ErrorMessage
        name={field.name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  ))}
</div>

{/* --- Contact Details --- */}
<p className="font-semibold mb-5 mt-10">Other Details</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
  {contactFields.map((field) => (
    <div key={field.name} className="flex flex-col">
      <Field
        
        name={field.name}
        placeholder={field.placeholder}
        className="px-3 py-6 outline-none border-gray-400 rounded-3xl border-2 w-full"
      />
      {/* <ErrorMessage
        name={field.name}
        component="div"
        className="text-red-500 text-sm mt-1"
      /> */}
    </div>
  ))}
</div>

</>
  );
};

export default Step2;
