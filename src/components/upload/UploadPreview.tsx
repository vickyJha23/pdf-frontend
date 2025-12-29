import { Box, Typography } from "@mui/material";
import React from "react";

const UploadPreview = ({files} : {files: File[] | []}) => {
  return (
    <Box mt={2} textAlign='center'>
      {files.length > 0 &&
        files.map((file, index) => (
          <Typography key={index} variant="body2" color="gray">
            {file.name.length > 20  ? file.name.slice(0, 20): file.name}
          </Typography>
        ))}
    </Box>
  );
};

export default UploadPreview;
