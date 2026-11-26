import React, { useState, useEffect } from 'react'
import LibraryButton from './LibraryButton'
import axios from 'axios';

function OfficeList() {
    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState("");

    async function loadOffices() {
        try {
            const response = await axios.get("http://localhost:8084/api/offices");
            setOffices(response.data);
        }
        catch (error) {
            alert("this error is " + error);
        }
    }

    useEffect(() => {
        loadOffices();
    }, []);

    async function deleteOffice(officeNumber) {
        try {
            const response = await axios.delete(`http://localhost:8084/api/offices/deleteByNumber/${officeNumber}`)

            if (response.status == 200) {
                alert("deleted sucessfully");
                loadOffices();
            }
            else {
                alert("Office delete failed");
            }
        }
        catch (error) {
            alert("this error is " + error);
        }
    }

    const filteredOffices = offices.filter(office =>
        office.name.toLowerCase().includes(search.toLowerCase()) ||
        String(office.officeNumber).includes(search)
    );

    return (
        <div>
            <h1>All Offices</h1>

            <input type="text" placeholder="Search by name or number"
                onChange={e => setSearch(e.target.value)} />

            <table border="1" style={{ margin: "20px auto" }}>
                <thead>
                    <tr>
                        <th>Office Name</th>
                        <th>Office Number</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOffices.map(office => (
                        <tr key={office.id}>
                            <td>{office.name}</td>
                            <td>{office.officeNumber}</td>
                            <td>
                                <LibraryButton buttonAction={() => deleteOffice(office.officeNumber)} buttonLabel="Delete" />
                                <LibraryButton buttonAction={() => { }} buttonLabel="Update" />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default OfficeList