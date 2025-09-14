// import { useEffect, useState } from "react"
// import { AppProps } from "../App"
import Cards from "../components/Cards"
import Table from "../components/Table"


function AdminPage() {




    return (<>
        <section className="w-100">
            <div className="row ">
                <div className="col-md-6 m-0 ">
                    <Cards title="Pending Requests" value={12} style="text-white bg-medium-blue p-3" />
                </div>
                <div className="col-md-6">
                    <Cards title="Issued Devices" value={34} style="p-3"  />
                </div>
            </div>
            <div className="mb-3">
                <input type="text" id="deviceFilter" className="form-control" placeholder="Filter devices by name or status..." />
            </div>
            {/* <!-- Filter Input --> */}

            <Table/>
        </section>
    </>)


}

export default AdminPage