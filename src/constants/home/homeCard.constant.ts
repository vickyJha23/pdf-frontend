import { jpgIcon, mergePdfIcon, pdfIcon, splitPdfIcon, wordIcon } from "@/public/icons/svg";

export interface homeCardType {
    icon: () => React.ReactElement<SVGElement>,
    icon2?: () => React.ReactElement<SVGElement>
    title: string;
    description: string;
}


export const HOME_CARDS: homeCardType [] = [
    {
     icon: mergePdfIcon,
     title: "Merge pdf",
     description: "Combine PDFs in the order you want with the easiest PDF merger available",
    },
    {   
      icon: splitPdfIcon,
      title: "Split PDF",
      description: "Separate one page or a whole set for easy conversion into independant PDF Files"    
    },
    {
        icon: jpgIcon,
        icon2: pdfIcon,
        title: "Jpg to PDF",
        description: "Convert jpg images to PDF in seconds. Easily adjust orientation and margins"
    }, 
    {
       icon: wordIcon,
       icon2: pdfIcon,
       title: "Word to Pdf",
       description: "Make DOC and DOCX files easy to read by converting them to pdf."
    }
]


