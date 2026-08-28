import { useEffect, useState } from "react";
import Header from "../components/Header";

const url = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

const User = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchUser();
  }, []);

  return (
    <>
      <Header />
      <table className="border-2 mx-auto mt-20 p-2 w-8/12">
        <thead>
          <tr className="h-10 bg-gray-300 border-b">
            <th className="border">Name</th>
            <th className="border">Lastname</th>
            <th className="border">Position</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {data.map((item, index) => {
            return (
              <tr key={item.id || index} className="border-b border-gray-300 h-9">
                <td>{item.name}</td>
                <td>{item.lastname}</td>
                <td>{item.position}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default User;