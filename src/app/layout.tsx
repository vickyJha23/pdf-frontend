import { ThemeProvider, CssBaseline } from "@mui/material";
import "./globals.css";
import { theme } from "../theme";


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

        <ThemeProvider theme={theme}>
          <CssBaseline /> 
            {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
