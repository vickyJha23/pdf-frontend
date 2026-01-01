import { AppBar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material'
import Link from 'next/link'
import React from 'react'
import MenuIcon from "@mui/icons-material/Menu";
const Navbar = () => {
  return (
     <AppBar position="sticky" color='default' elevation={1}>
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          sx={{ mr: 2, display: { md: "none" } }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h6"
          sx={{fontWeight: 600 }}
        >
          FlowByte
        </Typography>
        <Box sx={{ flexGrow: 1,  display: { xs: "none", md: "flex", justifyContent: 'center' }, gap: 2 }}>
          <Link href="/merge-pdf" color="inherit">Merge Pdf</Link>
          <Link href="/split-pdf" color="inherit">Split Pdf</Link>
          <Link href="/convert-pdf" color="inherit">Convert Pdf</Link>
        </Box>
        <Box sx={{ ml: 2 }} display='flex' gap={3}>
          <Button variant="outlined" color="inherit">
            Login
          </Button>
          <Button variant="contained" disableElevation color="error">
              Signup   
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
