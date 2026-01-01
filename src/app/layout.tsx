import { ThemeProvider, CssBaseline } from "@mui/material";
import "./globals.css";
import { theme } from "../theme";
import Navbar from "../components/layout/Nav";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={``}
      >
        <Navbar />

        <ThemeProvider theme={theme}>
          <CssBaseline /> 
            {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
