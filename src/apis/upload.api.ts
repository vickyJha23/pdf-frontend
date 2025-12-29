import axios from "axios"






export const uploadFileApi = async (files: File []):Promise<any> => {
     const fd = new FormData();
     files.forEach((file) => {
          fd.append("files", file);
     })
     const url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URI}/pdf/merge`
     console.log("url",url);
    return await axios.post(url, fd, {
          headers: {
             "Content-Type": "multipart/form-data"
          }       
     })
}
export const getFileUploadStatus = async (id: string) => {
    const url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URI}/pdf/status/${id}`;
    return await axios.get(url);
}

export const downloadPdf = async (jobId: string) => {
     const url = `${process.env.NEXT_PUBLIC_BACKEND_BASE_URI}/pdf/download/${jobId}`;
     const iframe = document.createElement("iframe");
     iframe.style.display= "none";
     iframe.src = url;
     document.body.appendChild(iframe);
     setTimeout(() => iframe.remove(), 1000)

}