import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Step1 from "../Steps/Step1";
import Step2 from "../Steps/Step2";
import Step3 from "../Steps/Step3";
import Firstsidebar from "../Firstsidebar/Firstsidebar";
import Step4 from "../Steps/Step4";

// Form values interface
export interface FormValues {
  username: string;
  ddoReg1: string;
  ddoReg2: string;
  ddoReg3: string;
  ddoReg4: string;
  ddoReg5: string;
     Address1:string;
    Address2:string;
    Address3:string;
    state:string;
    city:string;
    country:string;
    pincode:string;
     contactPerson:string;
    email:string;
    phone:string; 
 Authorized: string;   // ✅ add this
  PAORegNo: string;     // ✅ add this
  EntityId: string; 
  

}

const Allstep = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const initialValues: FormValues = {
    username: "",
    ddoReg1: "CGV007043B",
    ddoReg2: "",
    ddoReg3: "",
    ddoReg4: "",
    ddoReg5: "",
    Address1:"",
    Address2:"",
    Address3:"",
    state:"",
    city:"",
    country:"",
    pincode:"",
    contactPerson:"",
    email:"",
    phone:"",
   Authorized: "",   // ✅ initialize
  PAORegNo: "",     // ✅ initialize
  EntityId: "", 


  

  };

  const getValidationSchema = (step: number) => {
    switch (step) {
      case 1:
        return Yup.object({
          username: Yup.string()
            .min(3, "At least 3 characters required")
            .required("Username required"),
        });
     case 2:
  return Yup.object({
    ddoReg1: Yup.string().required("Field required"),
    ddoReg2: Yup.string().required("Field required"),

  });

      case 3:
        return Yup.object({
          Address1: Yup.string().required("Field required"),
          Address2: Yup.string().required("Field required"),
              contactPerson: Yup.string().required("Contact Person required"),
    email: Yup.string().email("Invalid Email").required("Email required"),
    phone: Yup.string().required("Phone required"),
        });
      default:
        return Yup.object();
    }
  };

  return (
    <div className="flex gap-2 px-2 mt-2 "> 
      <Firstsidebar currentStep ={currentStep}/>
      <div className="w-full h-[676px]   shadow-2xl rounded-2xl bg-gray-100  ">
    <Formik<FormValues>
      initialValues={initialValues}
      validationSchema={getValidationSchema(currentStep)}
      onSubmit={(values) => {
        if (currentStep < 4) {
          setCurrentStep(currentStep + 1);
        }
        else{
          console.log(values)
        }
      }}
    >
      {({ resetForm }) => (
    <Form className="flex flex-col h-full relative">
  {/* Scrollable content */}
  <div className="flex-1 overflow-y-auto p-4">
    {currentStep === 1 && <Step1 />}
    {currentStep === 2 && <Step2 />}
    {currentStep === 3 && <Step3 />}
    {currentStep === 4 && <Step4 />}
  </div>

  {/* Sticky buttons */}
  {currentStep < 4 && (
    <div className="flex gap-3 w-full bg-white py-10 px-6 rounded-b-2xl shadow-md sticky bottom-0 border-t-2 border-gray-400 ">
      {currentStep > 1 && (
        <button
          type="button"
          onClick={() => resetForm()}
          className="px-4 py-2 border rounded-xl"
        >
          Reset
        </button>
      )}
      <button
        type="submit"
        className="px-6 py-2 bg-black text-white rounded-xl"
      >
        {currentStep === 4 ? "Submit" : "Next"}
      </button>
    </div>
  )}

  {currentStep === 4 && (
    <div className="flex justify-center w-full bg-white py-4 px-6 rounded-b-2xl shadow-md sticky bottom-0">
      <button
        onClick={() => setCurrentStep(currentStep - 3)}
        className="px-6 py-2 bg-black text-white rounded-xl"
      >
        Back to Dashboard
      </button>
    </div>
  )}
</Form>



      )}
    </Formik>
    </div>
    </div>
  );
};

export default Allstep;
