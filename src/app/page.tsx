import Image from "next/image";
import { PageWrapper } from "./style";
import { Box, Container, Typography } from "@mui/material";

export default function Home() {
  return (
      <PageWrapper>
           <Container>
                <Box display='flex' flexDirection='column' gap={3} sx={{
                   p: 6,
                }}>
                    <Typography variant="h3" sx={{
                         textWrap: "nowrap"
                    }}>
                         Every tool you need to work with PDFs in one place
                    </Typography>
                    <Typography variant="h6">
                         Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
                    </Typography>
                </Box>
           </Container>  
      </PageWrapper>
  );
}
