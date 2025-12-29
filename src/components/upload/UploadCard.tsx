
import { UploadCardWrapper } from '@/src/app/upload/styles'
import React from 'react'

const UploadCard = ({children}: {children: React.ReactNode}) => {
  return (
     <UploadCardWrapper>
        {children}  
     </UploadCardWrapper>
  )
}

export default UploadCard
