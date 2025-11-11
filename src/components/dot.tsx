import { Box } from "@mui/material";

interface DotProps {
  color?: string;   // default color if not provided
  size?: number;    // diameter of the dot
}

const Dot = ({ color = "#1976d2", size = 12 }: DotProps) => {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
        display: "inline-block",
        mr: 1,
      }}
    />
  );
};
export default Dot;
