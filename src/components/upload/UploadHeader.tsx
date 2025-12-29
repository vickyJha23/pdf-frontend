import React from 'react';
import { IconWrapper } from '@/src/app/upload/styles';
import { Box, Typography } from '@mui/material';
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const UploadHeader = () => {
  return (
   <>
     <IconWrapper>
          <CloudUploadIcon color="info" sx={{ fontSize: 65 }} />
        </IconWrapper>
        <Box
          sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "5px",
            }}
            >
          <Typography
            variant="h5"
            fontWeight={600}
            sx={{
                color: "#2f2f2f",
            }}
            >
            Upload Your Pdf
          </Typography>
          <Typography
            variant="body2"
            sx={{
                color: "#6f6f6f",
                marginBottom: 2,
            }}
            >
            Select a file to start merging
          </Typography>
        </Box>
     </> 
  )
}

export default UploadHeader
