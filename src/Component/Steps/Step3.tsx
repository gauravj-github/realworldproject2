import Firstsidebar from "../Firstsidebar/Firstsidebar";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { RotateCw } from "lucide-react";
import Left from "../Firstsidebar/left";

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

const Step3 = () => {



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
  { name: "ddoReg1", label: "Address Line 1" },
  { name: "ddoReg2", label: "Address Line 1" },
  { name: "ddoReg3", label: "Address Line 2" },
  { name: "ddoReg4", label: "City" },
  { name: "ddoReg5", label: "State" },
  { name: "ddoReg5", label: "Country" },
  { name: "ddoReg5", label: "Pin Code" },

];
const otherDetail =[
   { name: "otherField1", label: "Alternate Phone No." },
  { name: "otherField2", label: "Mobile No." },
  { name: "otherField3", label: "Phone No." },
  { name: "otherField3", label: "Email Id" },
  { name: "otherField3", label: "De-Activation Date." },
  { name: "otherField3", label: "Activation Date" },


]
  return (
    <div className="flex flex-col md:flex-row px-2  h-[676px] relative">
      <Firstsidebar />
      
      <div className="w-full md:w-3/4 shadow-2xl p-5 bg-gray-50 flex flex-col overflow-y-auto">
        <h1 className="font-bold text-2xl mb-6">DDO Modification Form</h1>
                <span className="mb-5 font-bold">Address</span>


        <Formik<FormValues>
          initialValues={initialValues}
          validationSchema={UserSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("Form Data:", values);
            resetForm();
          }}
        >
          {({ isSubmitting, handleReset }) => (
            <>
              {/* Scrollable form fields */}
              <Form className="flex-1  grid sm:grid-col-1 md:grid-cols-2 gap-8">
                {fields.map((field) => (
                  <div key={field.name} className="relative min-h-[60px]">
                    <Field
                      type="text"
                      name={field.name}
                      placeholder={`Enter ${field.label}`}
                      className="peer w-full px-3 py-5 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-black placeholder:text-xl"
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

                <div className="col-span-1 md:col-span-2 mt-6 mb-30">
                  <h2 className="text-lg font-semibold mb-5">Cotact Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                    {otherDetail.map((field) => (
                      <div key={field.name} className="relative min-h-[60px] ">
                        <Field
                          type="text"
                          name={field.name}
                          placeholder={`Enter ${field.label}`}
                          className="peer w-full px-3 py-5 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-black placeholder:text-xl"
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
                  </div>
                </div>
              </Form>

              {/* Buttons */}
                 <div className="flex gap-3 mt-4 absolute bottom-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-3 px-6 text-black rounded-full border flex items-center space-x-2 "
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
            </>
          )}
        </Formik>
      </div>
      <Left/>
    </div>
  )
}

export default Step3








