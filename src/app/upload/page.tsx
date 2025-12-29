"use client";
import React, { useRef } from "react";
import { PageWrapper, VisuallyInputHidden } from "./styles";
import UploadCard from "@/src/components/upload/UploadCard";
import UploadHeader from "@/src/components/upload/UploadHeader";
import UploadAction from "@/src/components/upload/UploadAction";
import useUpload from "@/src/hooks/useUpload";
import { Divider } from "@mui/material";
import UploadPreview from "@/src/components/upload/UploadPreview";
import UploadProgress from "@/src/components/upload/UploadProgress";
import UploadError from "@/src/components/upload/UploadError";
import UploadResult from "@/src/components/upload/UploadResult";

const UploadPage = () => {
  const inputFileRef = useRef<HTMLInputElement | null>(null);
  const { files, error, progress, status, setFiles, startUpload, handleDownloadPdf} =
    useUpload();

  const handleClick = () => {
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  return (
    <PageWrapper>
      <UploadCard>
        <UploadHeader />
        <Divider
          sx={{
            width: "100%",
          }}
        />
        <VisuallyInputHidden
          onChange={handleFileChange}
          ref={inputFileRef}
          type="File"
          accept="application/pdf"
          multiple
        />
        <UploadPreview files={files} />
        {status === "processing" && <UploadProgress progress={progress} />}
        {status === "failed" && <UploadError message={error} />}
        {status === "completed" && <UploadResult onDownload = {handleDownloadPdf} />}
        <UploadAction
          title={
            status === "idle"
              ? "Choose Your File"
              : status === "uploading"
              ? "Uploading..."
              : status === "processing"
              ? "Processing"
              : status === "completed"
              ? "Start New"
              : "Retry"
          }
          onChoose={
            status === "completed"
              ? () => window.location.reload()
              : files.length > 0
              ? startUpload
              : handleClick
          }
          disabled={status === "uploading" || status === "processing"}
        />
      </UploadCard>
    </PageWrapper>
  );
};

export default UploadPage;
