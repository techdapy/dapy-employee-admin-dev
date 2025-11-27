import { Box } from "@mui/material";

const CircleBox = ({ size = 25, color = "#ccc", children }) => (
  <Box
    sx={{
      width: size,
      height: size,
      borderRadius: "50%",
      backgroundColor: color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
      userSelect: "none",
    }}
  >
    {children}
  </Box>
);

export default CircleBox;
