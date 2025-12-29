import { Box, LinearProgress, Typography } from '@mui/material';
import React from 'react'

interface props {
     progress: number;
}


const UploadProgress = ({progress}: props) => {
  return (
      <Box width="100%" mt={2}>
           <LinearProgress value={progress} />
           <Typography mt={1}>Processing... {progress}%</Typography> 
      </Box>
  )
}

export default UploadProgress
