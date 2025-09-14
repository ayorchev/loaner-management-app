// interface TableProps {
//     title: string;
//     value: number | string;
//     style?: string; 
// }
function Table() {
    return (

        // <!-- Devices Table -->
    <div className="card">
      <div className="card-header bg-medium-blue text-white">
        Device Status Overview
      </div>
      <div className="card-body">
        <table className="table table-striped table-bordered" id="deviceTable">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Device Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Assigned To</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Dell Latitude 5420</td>
              <td>Laptop</td>
              <td><span className="badge bg-success">Issued</span></td>
              <td>Ayomide Dosumu</td>
            </tr>
            <tr>
              <td>2</td>
              <td>iPhone 13</td>
              <td>Mobile</td>
              <td><span className="badge bg-warning text-dark">Pending</span></td>
              <td>George Nsoribe</td>
            </tr>
            <tr>
              <td>3</td>
              <td>HP EliteBook</td>
              <td>Laptop</td>
              <td><span className="badge bg-danger">Returned</span></td>
              <td>Chinedu Nwaneli</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Samsung Galaxy Tab</td>
              <td>Tablet</td>
              <td><span className="badge bg-success">Issued</span></td>
              <td>Jane Doe</td>
            </tr>
            <tr>
              <td>5</td>
              <td>MacBook Pro</td>
              <td>Laptop</td>
              <td><span className="badge bg-warning text-dark">Pending</span></td>
              <td>John Smith</td>
            </tr>
          </tbody>
        </table>

        {/* <!-- Pagination --> */}
        <nav>
          <ul className="pagination justify-content-center" id="pagination">
          </ul>
        </nav>
      </div>
    </div>
    )
}


export default Table