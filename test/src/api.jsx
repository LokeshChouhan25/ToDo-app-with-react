import { useEffect, useState } from "react";
import "./api.css"

export function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api?results=7")
      .then((response) => response.json())
      .then((res) => setData(res.results)) 
      .catch((error) =>
        console.error("Error in data fetching", error)
      );
  }, []);

  return (
    <>
      <h1>Data From API</h1>
      <table border={1} cellPadding={5} cellSpacing={0}>
          <thead>
            <tr class="frow">
                <th>Photo</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Age</th>
                <th>Email</th>
                <th>State</th>
                <th>City</th>
            </tr>
        </thead>
        {data.map((users, index) => (
          <tr>
                        <th key={index}><img src={users.picture.thumbnail}/></th>
                        <td>{users.name.title}. {users.name.first} {users.name.last}</td>
                        <td>{users.gender}</td>
                        <td>{users.dob.age}</td>
                        <td>{users.email}</td>
                        <td>{users.location.state}</td>
                        <td>{users.location.city}</td>
                        </tr>
        ))}
      </table>
    </>
  );
}
