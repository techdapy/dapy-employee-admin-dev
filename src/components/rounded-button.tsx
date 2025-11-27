import React from "react";
import { Button } from "@mui/material";

interface RoundedButtonProps {
  text?: string;
  color?: "primary" | "secondary" | "success" | "error" | "warning" | "info";
  size?: "small" | "medium" | "large";
  onClick?: () => void;
  children?: React.ReactNode; // optional icon or custom content
}

const RoundedButton: React.FC<RoundedButtonProps> = ({
  text,
  color = "primary",
  size = "medium",
  onClick,
  children,
}) => {
  return (
    <Button
      variant="contained"
      color={color}
      size={size}
      onClick={onClick}
      sx={{
        borderRadius: "50px", // fully rounded
        textTransform: "none", // keep text case normal
        px: 3, // horizontal padding
        ml: 1, // left margin
      }}
      startIcon={children} // if you pass an icon as children
    >
      {text}
    </Button>
  );
};

export default RoundedButton;
