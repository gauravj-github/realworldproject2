import Nav from "./Component/Head/Nav"
import Step1 from "./Component/Steps/Step1"
import Step2 from "./Component/Steps/Step2"
import Step3 from "./Component/Steps/Step3"


function App() {

  return (
    <>
    <Nav/>
   <Step1/>
   <div className="mt-30"></div>
    <Step2/>
   <div className="mt-30"></div>
<Step3/>
    <div className="mb-[300px]"></div>
    </>
  )
}

export default App
