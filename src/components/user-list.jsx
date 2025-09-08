import axios from "axios"

export const UserList = ({ users, onDelete }) => {
  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:4002/users/${id}`)
      .then(() => {
        onDelete(id) 
      })
      .catch((error) => {
        console.error("Failed to delete", error)
      })
  }

  return (
    <div className="col-md-8">
      <h1>User List</h1>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>age</th>
            <th>actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm mx-2" onClick={() => handleDelete(user.id)}>Delete</button>
                <button className="btn btn-success btn-sm mx-2">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

