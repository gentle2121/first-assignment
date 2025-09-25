import React, { useEffect, useState } from "react";



import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
const Fetchdata = () => {
  const [viewResult, setViewResult] = useState([]);
  console.log(viewResult);
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get(
          "https://fullstack-student-backend.onrender.com/api/products"
        );
        console.log(data);

        setViewResult(data);
      } catch (error) {
        console.error("Result not Found:", error);
      }
    };

    fetchPosts();
  }, []);

const navigate =useNavigate();
const handlenavigation=(id:any)=>(
  navigate(`/Alldata/${id}`)
);




  return (
    <div>
{viewResult.map((items:any)=>(
        <>
        
        <h1>{items.id}</h1>
<h2>{items.firstname}</h2>
<h3>{items.lastname}</h3>
<h4>{items.email}</h4>
<h4>{items.role}</h4>




        <button>
      <a href={`/Alldata/${items._id}`}>
      click to view user details
      </a>
    </button>

        </>

      ) ) };
  
    </div>
    
  );
};


export default Fetchdata;
































































