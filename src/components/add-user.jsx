import axios from "axios"
import { useState } from "react"

export const AddUser = ({ onAdd }) => {
  const [user, setUser] = useState({ name: "", age: "" })
  const [error, setError] = useState("")

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!user.name.trim() || !user.age.trim()) {
      setError("Please fill in all fields")
      return
    }
    if (isNaN(user.age)) {
      setError("Age field must be a number")
      return
    }
    setError("") 
    axios
      .post("http://localhost:4002/users", {
        ...user,
        age: Number(user.age), 
      })
      .then((response) => {
        onAdd(response.data)
        setUser({ name: "", age: "" })
      })
  }

  return (
    <div className="col-md-4">
      <h2>Add user</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            className="form-control"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
        </div>
        <div>
          <label>Age</label>
          <input
            className="form-control"
            value={user.age}
            onChange={(e) => setUser({ ...user, age: e.target.value })}
          />
        </div>
        {error && <p className="text-danger mt-2">{error}</p>}
        <button className="btn btn-outline-success my-2">Save</button>
      </form>
    </div>
  )
}
