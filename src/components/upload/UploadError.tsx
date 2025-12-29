import React from 'react'
import {Typography} from "@mui/material";
 
interface props {
      message: string | null;
}

const UploadError = ({message}: props) => {
  return (
      <Typography mt={1}>{
          message
        }</Typography>
  )
}

export default UploadError
