import { color } from "@/src/styles/color";
import { Paper, styled } from "@mui/material";


export const CardWrapper = styled(Paper)(() => ({
      width: 320,
      height: 220,
      background: color.white,
      borderRadius: 5
}))