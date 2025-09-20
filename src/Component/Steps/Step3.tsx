import { Field, ErrorMessage } from "formik";

const Step3 = () => {
      const fields = [
  { name: "Address1", label: "Address Line 1" },
  { name: "Address2", label: "Address Line 1" },
  { name: "Address3", label: "Address Line 2" },
  { name: "state", label: "State" },
  { name: "city", label: "City" },
  { name: "country", label: "country" },
  { name: "pincode", label: "Pin Code" },

];
  const contactFields = [
  { name: "contactPerson", placeholder: "Enter Contact Person Name" },
  { name: "email", placeholder: "Enter Email Address" },
  { name: "phone", placeholder: "Enter Phone Number"}
];
  return (
    <>
    <span className="font-bold text-2xl flex  mb-8 ">DDO Modification Form</span>
    <p className="font-semibold mb-5">DDO Detail</p>
   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
   
    {fields.map((field)=>(  <div key={field.name} className="flex flex-col">
    <Field
      type="text"
      name={field.name}
      placeholder={`Enter  ${field.label}`}      className="border-2 px-3 py-6 outline-none border-gray-400 rounded-3xl w-full"
    />
    <ErrorMessage
      name={field.name}
      component="div"
      className="text-red-500 text-sm mt-1"
    />
  </div>))}


</div>
<p className="font-semibold mb-5 mt-10">Contact Detail</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-5">
  {contactFields.map((field) => (
    <div key={field.name} className="flex flex-col">
      <Field
        
        name={field.name}
        placeholder={field.placeholder}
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
</>
  );
};

export default Step3;
