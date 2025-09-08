import { useState, useEffect } from "react"
import { AddUser } from "./components/add-user"
import { UserList } from "./components/user-list"
import axios from "axios"

export default function App() {
  const [users, setUsers] = useState([])
  const handleAdd = user => setUsers([...users, user])
  const handleDelete = id => {
    setUsers(users.filter(user => user.id !== id))
  }

  useEffect(() => {
    axios
      .get("http://localhost:4002/users")
      .then(response => {
        setUsers(response.data)
      })
  }, [])

  return (
    <div className="row">
      <UserList users={users} onDelete={handleDelete} />
      <AddUser onAdd={handleAdd} />
    </div>
  )
}
