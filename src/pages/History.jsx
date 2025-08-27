import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { Divider, Paper, Stack, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { MdDelete } from "react-icons/md";
import { getHistoryAPI } from '../services/allAPI';

function History() {
  const [resume, setResume] = useState([])

  useEffect(() => {
    getHistory()
  }, [])

  const getHistory = async () => {
    try {
      const result = await getHistoryAPI()
      setResume(result.data)
    } catch (err) {
      console.log(err);

    }
  }
  //  console.log(resume);


  return (
    <div>
      <h1 className='text-center my-5'>Resume Downloaded History</h1>
      <span><Link to={"/"} style={{ marginTop: '-83px' }} className='float-end'>Back</Link></span>
      <Box component="section" className='container-fluid'>
        <div className='row'>
          {
            resume.length > 0 ?
              resume?.map((item, index)=>(
          <div key={index} className='col-md-4'>
            <Paper elevation={3} sx={{ my: 5, p: 5, textAlign: 'center' }}>
              <div className='d-flex align-items-center justify-content-evenly'>
                <h6>Review At: <br /> {item?.timeStamp}</h6>
                <Button className='text-danger fs-5 ms-5'><MdDelete /></Button>
              </div>
              <div className="border rounded p-3">
                <img className='img-fluid' src={item?.imgURL} alt="resume" />
              </div>

            </Paper>
          </div>
          ))
          :
          <p>Histor is empty</p>
        }

        </div>
      </Box>
    </div>
  )
}

export default History