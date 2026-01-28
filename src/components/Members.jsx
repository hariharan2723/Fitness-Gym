import { useState, useEffect } from "react";

export default function Members() {
  const [name, setName] = useState("");
  const [members, setMembers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("members")) || [];
    setMembers(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("members", JSON.stringify(members));
  }, [members]);

  const addMember = () => {
    if (!name) return;

    if (editIndex !== null) {
      const updated = [...members];
      updated[editIndex] = name;
      setMembers(updated);
      setEditIndex(null);
    } else {
      setMembers([...members, name]);
    }
    setName("");
  };

  return (
    <div
      className="members"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f')",
      }}
    >
      <div className="member-box">
        <h2>Gym Members</h2>

        <input
          type="text"
          placeholder="Enter member name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addMember}>
          {editIndex !== null ? "Update" : "Add"}
        </button>

        <ul>
          {members.map((m, i) => (
            <li key={i}>
              {m}
              <span>
                <button onClick={() => {
                  setName(m);
                  setEditIndex(i);
                }}>Edit</button>
                <button onClick={() =>
                  setMembers(members.filter((_, idx) => idx !== i))
                }>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
