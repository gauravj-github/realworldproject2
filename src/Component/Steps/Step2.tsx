import Firstsidebar from "../Firstsidebar/Firstsidebar";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { RotateCw } from "lucide-react";

interface FormValues {
  ddoReg1: string;
  ddoReg2: string;
  ddoReg3: string;
  ddoReg4: string;
  ddoReg5: string;
  otherField1: string;
  otherField2: string;
  otherField3: string;
}

const Step2 = () => {
  const UserSchema = Yup.object().shape({
    ddoReg1: Yup.string().required("DDOB Number is required"),
    ddoReg2: Yup.string().required("DDOB Number is required"),
    ddoReg3: Yup.string().required("DDOB Number is required"),
    ddoReg4: Yup.string().required("DDOB Number is required"),
    ddoReg5: Yup.string().required("DDOB Number is required"),
  });

  const initialValues: FormValues = {
    ddoReg1: "CGV007043B",
    ddoReg2: "",
    ddoReg3: "",
    ddoReg4: "",
    ddoReg5: "",
    otherField1:"",
    otherField2:"",
    otherField3:""
    
  };


  const fields = [
  { name: "ddoReg1", label: "DDO Reg.No." },
  { name: "ddoReg2", label: "DDO Code" },
  { name: "ddoReg3", label: "DDO office" },
  { name: "ddoReg4", label: "DDO department" },
  { name: "ddoReg5", label: "DDO Ministry Name" },

];
const otherDetail =[
   { name: "otherField1", label: "Authorized Contact Person’s Designation" },
  { name: "otherField2", label: "PAO Reg No." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },
  { name: "otherField3", label: "Entity id." },

]

  return (
    <div className="flex gap-2 px-2 relative">
      <Firstsidebar />
      <div className="w-full md:w-[75%] shadow-2xl p-5 bg-gray-50 h-[676px] overflow-y-auto">
        <h1 className="font-bold text-2xl mb-6 ">DDO Modification Form</h1>

        <Formik<FormValues>
          initialValues={initialValues}
          validationSchema={UserSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("Form Data:", values);
            resetForm();
          }}
        >
          {({ isSubmitting, handleReset }) => (
            <Form className="grid md:grid-cols-2 gap-4 w-full cursor-pointer">
              {fields.map((field) => (
  <div key={field.name} className="relative min-h-[60px] ">
    <Field
      type="text"
      name={field.name}
      placeholder={`Enten ${field.label}`}
      className="peer w-full px-3 py-5 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
    />
    <label
      htmlFor={field.name}
      className="absolute left-3 top-[-8px] bg-gray-50 text-sm px-1"
    >
      {field.label}
    </label>
    <ErrorMessage
      name={field.name}
      component="div"
      className="text-red-500 text-sm mt-1"
    />
  </div>
))}


    <div className="col-span-2 mt-6">
    <h2 className="text-lg font-semibold">Other Details</h2>
    <div className="grid grid-cols-2 gap-4 mt-3">
      {otherDetail.map((key) => (
        <div key={key.name} className="relative min-h-[60px]">
          <Field
            type="text"
            name={key.name}
            placeholder={`Enter${key.name}`}
            className="peer w-full px-3 py-5 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
          />
          <label
            htmlFor={key.name}
            className="absolute left-3 top-[-8px] bg-gray-50 text-sm px-1"
          >
            {key.label}
          </label>
          <ErrorMessage
            name={key.name}
            component="div"
            className="text-red-500 text-sm mt-1"
          />
        </div>
      ))}
    </div>
  </div>

              {/* Submit & Reset Buttons */}
              <div className="flex absolute bottom-0 mt-4 gap-3 col-span-2  py-5 bg-white w-[71%]">
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-3 px-6 text-black rounded-full border flex items-center space-x-2"
                >
                  <RotateCw size={16} />
                  <span>Reset</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="py-3 px-8 bg-black text-white rounded-full"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
        
      </div>
    </div>
  );
};

export default Step2;
