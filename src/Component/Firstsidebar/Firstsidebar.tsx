interface FirstsidebarProps {
  currentStep: number;
}
const Firstsidebar = ( { currentStep }: FirstsidebarProps) => {
  return (
    <div  className=" hidden md:block w-[20%] h-[676px] shadow-2xl p-3 rounded-2xl bg-gray-100">
        <span className="bg-purple-200 px-3 py-1 rounded-xl">Step {currentStep}/4</span>
        <div className="mt-[30px]">
            <p>DDo Details</p>
            <p>DDo Modification Form</p>
            <p>Address and Contact</p>
            <p>modification Status</p>
        </div>
    </div>
  )
}

export default Firstsidebar