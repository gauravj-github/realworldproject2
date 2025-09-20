import Firstsidebar from "../Firstsidebar/Firstsidebar";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { RotateCw } from "lucide-react";
import Left from "../Firstsidebar/left";

interface FormValues {
  username: string;
}

const Step1 = () => {
  const UserSchema = Yup.object().shape({
    username: Yup.string()
      .min(3, "At least 3 characters required")
      .required("DDOB Number is required"),
  });

  const initialValues: FormValues = { username: "" };

  return (
    <div className="flex px-2 ">
      <Firstsidebar />
      <div className="w-full md:w-[75%] h-[676px] shadow-2xl p-5 bg-gray-50">
        <h1 className="font-bold text-2xl mb-6">DDO Modification</h1>

        <Formik<FormValues>
          initialValues={initialValues}
          validationSchema={UserSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("Form Data:", values);
            resetForm();
          }}
        >
          {({ isSubmitting, handleReset }) => (
            <Form className="flex flex-col  h-[550px] justify-between ">
              {/* Username Field */}
              <div className="w-full  relative md:w-[50%] min-h-[60px]">
                <Field
                  type="text"
                  name="username"
                  placeholder="Enter DDO Registration Number"
                  className="peer w-full px-3 py-5 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-black placeholder:text-xl"
                />
                <label
                  htmlFor="username"
                  className="absolute left-3 top-[-8px] bg-gray-50 text-sm px-1"
                >
                  DDOB Reg.No.
                </label>
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit & Reset Buttons */}
              <div className="flex justify-start gap-3 mt-6 border-t border-gray-300 py-5">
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
      <Left/>
    </div>
  );
};

export default Step1;
