import axios from 'axios';
import { useState,useEffect } from 'react'


import './App.css'

function App() {
  const [details, setDetails] = useState([]);
  const [loading,setLoading]=useState(true);

  async function getDetails(){
    try{
      const response = await axios.get('http://student-ract-env.eba-akcygibk.ap-southeast-2.elasticbeanstalk.com/users');
      setDetails(response.data);
    }catch(err){
      console.log(err.data.message);
    } finally{
      setLoading(false);
    }

  }

  useEffect(()=>{
    getDetails();
  },[]);

  if(loading){
    return <h2>Loading...</h2>
  }


  return (
    <>
    <h1>Hello</h1>
    <div className='container'>
      {
        details.map((user)=>{
          return (
            <div key={user.id}>
              <p>{`Name:${user.name}`}</p>
              <p>{`Email:${user.email}`}</p>
              </div>
          )


        })
      }

    </div>
     
    </>
  )
}

export default App
