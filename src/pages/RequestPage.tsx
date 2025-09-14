import { useEffect, useState } from "react"
// import { AppProps } from "../App"

interface Device {
    id: string;
    name: string;
    serialNumber: string;
}

function RequestPage() {
    const [formData, setFormData] = useState({
        userEmail:"", 
        userName:"", 
        message:"", 
        checked: true, 
        device:''
    })
    const [switchText, setSwitchText] = useState("Loan a device?")
    useEffect(() => {

    }, [])

    const handleSubmit = () => {

    }

    const handleSwitch = () => {
        setFormData({...formData, checked: !formData.checked}); 

        if(!formData.checked){
            setSwitchText("Loan a device"); 
        }else{
             setSwitchText("Return a device?"); 
        }
        
    }

    const options: Device[] = [
        {
            id: "1",
            name:"Owl DTBQ Speakers",
            serialNumber: "QW-12345-WWRF"
        },
          {
            id: "2",
            name:"Owl DTS13 Speakers",
            serialNumber: "QW-98635-WWRF"
        },
          {
            id: "3",
            name:"MM1 DQBQ Speakers",
            serialNumber: "QW-43512-WWRF"
        }
    ]
    return (<>
        <section className="w-100 d-flex justify-content-center">
            <div className="row ">
                <form onSubmit={handleSubmit}>
                    <div className="row flex-md-wrap flex-lg-nowrap">
                        <div className="col-sm-12 col-md-6">
                            <p >
                                <label htmlFor="user-name" className="d-block">Name:</label>
                                <input className="form-control" id="user-name" value={formData.userName} disabled type="text" />
                            </p>
                        </div>
                        <div className="col-sm-12 col-md-6">
                            <p>
                                <label htmlFor="user-email" className="d-block">Email Address:</label>
                                <input className="form-control" id="user-email" type="email" disabled value={formData.userEmail} />
                            </p>
                        </div>

                    </div>
                    <br />
                    <div className="row flex-md-wrap flex-lg-nowrap">
                        <div className="col-sm-12 col-md-6 d-flex align-items-center">
                            
                                <div className="form-check form-switch">
                                    <input className="form-check-input" id="request-type" type="checkbox" checked={formData.checked} onChange={handleSwitch} role="switch"/>
                                        <label htmlFor="request-type"  className="form-check-label" >{switchText}</label>
                                </div>
                            
                        </div>
                        <div className="col-sm-12 col-md-6">
                            
                                 <p>
                                    <label htmlFor="request-device" className="d-block">Type of Device:</label>
                                    <select id="request-device" className="auto-size form-select">
                                        {
                                            options.map(option=>(
                                                <option key={option.id} value={option.id}>{option.name} - {option.serialNumber}</option>
                                            ))
                                        }
                                        
                                    </select>
                                </p>
                        </div>
                       
                    </div>
                    <p>
                        <label className="d-block">Your Message:</label>
                        <textarea id="contact-message" placeholder="Provide details of your request, if any.." rows={10} cols={100}></textarea>
                    </p>
                    <input type="submit" className="button" value="Submit Request" />

                </form>
            </div>
        </section>
    </>)


}

export default RequestPage