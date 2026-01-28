import { useState } from "react";

export default function Admin() {
  const [name,setName]=useState("");
  const [img,setImg]=useState("");
  const [editId,setEditId]=useState(null);

  const data = JSON.parse(localStorage.getItem("programs")) || [];

  const save = () => {
    const newData = editId
      ? data.map(d=>d.id===editId?{id:editId,name,img}:d)
      : [...data,{id:Date.now(),name,img}];

    localStorage.setItem("programs",JSON.stringify(newData));
    setName(""); setImg(""); setEditId(null);
  };

  const del = (id) => {
    localStorage.setItem(
      "programs",
      JSON.stringify(data.filter(d=>d.id!==id))
    );
  };

  return (
    <div>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Program"/>
      <input value={img} onChange={e=>setImg(e.target.value)} placeholder="Image URL"/>
      <button onClick={save}>{editId?"Update":"Add"}</button>

      {data.map(d=>(
        <div key={d.id}>
          {d.name}
          <button onClick={()=>{setName(d.name);setImg(d.img);setEditId(d.id)}}>Edit</button>
          <button onClick={()=>del(d.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
