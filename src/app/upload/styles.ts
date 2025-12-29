'use client'

import { color } from "@/src/styles/color"
import { Box, Paper } from "@mui/material"
import {styled} from "@mui/material/styles"

export const PageWrapper = styled(Box)(() => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: `linear-gradient(135deg, ${color.backgroundStart}, ${color.backgroundEnd})`
}))


export const UploadCardWrapper = styled(Paper)(() => ({
      background: color.surface,
      width: 420,  
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
}))

export const IconWrapper = styled(Box)(({theme}) => ({
     margin: '0 auto',
     display: 'flex',
     alignItems: 'center',
     justifyContent: 'center',  
     marginBottom: theme.spacing(2),
}))


export const VisuallyInputHidden = styled('input')(() => ({
     border: '1px solid red',
     clip: 'rect(0 0 0 0)',
     clipPath: 'inset(50%)',
     height: 1,
     width: 1,
     overflow: 'hidden',
}))