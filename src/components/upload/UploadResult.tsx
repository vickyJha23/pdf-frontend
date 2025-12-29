import { Box, Typography } from "@mui/material";
import React from "react";

const UploadResult = ({onDownload}: {onDownload: () => void}) => {
  return (
    <Box mt={2} textAlign="center">
      <Typography color="green">Merge Completed</Typography>
      <button onClick={onDownload}>
        Download Pdf
      </button>
    </Box>
  );
};

export default UploadResult;
