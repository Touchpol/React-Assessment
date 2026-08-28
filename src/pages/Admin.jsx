import { useEffect, useState } from "react";
import Header from "../components/Header";

const url = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

const Admin = () => {
  const [user, setUser] = useState({
    name: "",
    lastname: "",
    position: "",
  });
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

  const createUser = async (e) => {
    e.preventDefault();
    try {
      if (
        user.name.trim() !== "" &&
        user.lastname.trim() !== "" &&
        user.position.trim() !== ""
      ) {
        const response = await fetch(url, {
          method: "POST",
          body: JSON.stringify(user),
          headers: {
            "Content-type": "application/json",
          },
        });
        const result = await response.json();
        setData((prevData) => [...prevData, result]);
        setUser({
          name: "",
          lastname: "",
          position: "",
        });
      } else {
        alert("ใส่ค่าด้วยฮับ");
      }
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`${url}/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setData((prevData) => prevData.filter((item) => item.id !== id));
      }
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <>
      <Header />
      <div className="w-8/12 mx-auto my-10">
        <h3 className="font-bold">Create User Here</h3>
        <form className="flex gap-4" onSubmit={createUser}>
          <input
            className="w-1/3 border py-3 px-2 rounded-xl"
            value={user.name}
            onChange={(event) => setUser({ ...user, name: event.target.value })}
            type="text"
            placeholder="Name"
          />
          <input
            className="w-1/3 border py-3 px-2 rounded-xl"
            value={user.lastname}
            onChange={(event) =>
              setUser({ ...user, lastname: event.target.value })
            }
            type="text"
            placeholder="Lastname"
          />
          <input
            className="w-1/3 border py-3 px-2 rounded-xl"
            value={user.position}
            onChange={(event) =>
              setUser({ ...user, position: event.target.value })
            }
            type="text"
            placeholder="Position"
          />
          <button
            className="bg-blue-700 text-white w-20 rounded-xl"
            type="submit"
          >
            Save
          </button>
        </form>
      </div>
      <table className="border-2 mx-auto mt-20 p-2 w-8/12">
        <thead>
          <tr className="h-10 bg-gray-300 border-b">
            <th className="border">Name</th>
            <th className="border">Lastname</th>
            <th className="border">Position</th>
            <th className="border">Action</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {data.map((item, index) => {
            return (
              <tr key={item.id || index} className="border-b border-gray-300 h-9">
                <td>{item.name}</td>
                <td>{item.lastname}</td>
                <td>{item.position}</td>
                <td>
                  <button
                    onClick={() => deleteUser(item.id)}
                    className="text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default Admin;