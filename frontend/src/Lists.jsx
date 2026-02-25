import React, { useEffect, useState } from "react";
import axios from "axios";


const Lists = () => {
   const [filtered, setFiltered] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 4;


  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await axios.get("http://localhost:8000/get");
        setFiltered(response.data);
      } catch (error) {
        console.error("Error fetching profiles:", error);
      }
    };
   fetchProfiles();
  }, []);
  const startIndex = (page - 1) * limit;
  const paginatedProfiles = filtered.slice(startIndex, startIndex + limit);
  const totalPages = Math.ceil(filtered.length / limit);


const updated=async()=>{
await axios.put(`http://localhost:8000/update/${id}`)


}

const deleted = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:8000/delete/${id}`);
        alert('Product deleted successfully!');
        setFiltered(filtered.filter(p => p._id !== id));
      } catch (error) {
        alert('Error deleting product');
      }
    }
  };
  return (
    <div>
    
      {filtered.length > 0 ? (
        <div className="cont-2">
            {paginatedProfiles.map((to) => (
              <div className="cont-3" key={to.id}>
                <h4>{to.title}</h4>
                <div className="desc">{to.description}</div>
                <div>
                    <button className="edit" onClick={updated}>edit</button>
                    <button className="delete" onClick={deleted}>delete</button>
                </div>
              </div>
            ))}
         </div>
      ) : (
        <p>No results found</p>
      )}

    
      <button onClick={() => setPage(page - 1)} disabled={page === 1} className="addbtn">
        Prev
      </button>
      <span style={{ margin: "0 10px" }}>
        Page {page} of {totalPages}
      </span>
    
      <button onClick={() => setPage(page + 1)} disabled={page >= totalPages} className="addbtn">
        Next
      </button>



      {/* {filtered.length > 0 ? (
        <ul>
          {filtered.map((e) => (
            <li key={e.id}>
              <h4>{e.title} </h4>
              <p>{e.description}</p> 
            </li>
          ))}
        </ul>
      ) : (
        <p>No results found</p>
      )} */}
    </div>
  );
};

export default Lists
