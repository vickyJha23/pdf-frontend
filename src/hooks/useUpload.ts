 import React, { useEffect, useState } from 'react';
import { getFileUploadStatus, uploadFileApi, downloadPdf } from '../apis/upload.api';
import axios from 'axios';
 
 const useUpload = () => {
      const [files, setFiles] = useState<File [] | []>([]);
      const [loading, setLoading] = useState<boolean>(false);
      const [jobId, setJobId] = useState<string>("");
      const [error, setError] = useState<string | null>(null);
      const [progress, setProgress] = useState<number>(0);
      const [status, setStatus] = useState<"idle" | "uploading" | "processing" | "completed" | "failed">("idle");

      const startUpload = async () => {
            if(files.length == 0) {
                return;
            }
            setLoading(true);
            setStatus("uploading");
            try {
                const response = await uploadFileApi(files);
                const data = response.data;
                setStatus("processing");
                setJobId(data.data.jobId) 
                
            } catch (error:any) {
                 setStatus("failed");   
                 setError(error.message)
            }
            finally {
                  setLoading(false);
                  setFiles([]);
            }
      }

      useEffect(() => {
         if(!jobId) return;
         const intervalId = setInterval(async () => {
              const uploadedFileResponse = await getFileUploadStatus(jobId);
              const status = uploadedFileResponse.data.state;
              setProgress(uploadedFileResponse.data.progress);
              if(status === "completed" || status === "failed") {
                   setStatus("completed");  
                 return clearInterval(intervalId);
             }
             if(status === "failed") {
                  setStatus("failed")
                  return clearInterval(intervalId)
             } 
                setStatus(status);
         }, 2000)     
        return () => clearInterval(intervalId);
      }, [jobId])

     const handleDownloadPdf = async () => {
         if(!jobId) return;
         try {
            await downloadPdf(jobId);   
         } catch (error) {
             console.log(error);
         }

     }
    return  {files, error, progress, status, setFiles, loading, jobId, startUpload, handleDownloadPdf};
 }
 
 export default useUpload

