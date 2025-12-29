import { Button } from "@mui/material";
import React from "react";

interface UploadActionType {
   title: string;
  onChoose: () => void   ;
  disabled: boolean;
}

const UploadAction = ({title, onChoose, disabled}: UploadActionType) => {
  return (
    <Button
      onClick={() => onChoose()}
      disabled={disabled}
      variant="contained"
      disableElevation
      style={{
        margin: "18px 0",
      }}
    >
      {title}
    </Button>
  );
};

export default UploadAction;
