import * as React from "react";
import { Modal, Box, Button } from "@mui/material";

interface ReusableModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  width?: number;
  children: React.ReactNode;
  showCloseButton?: boolean;
}

export default function ReusableModal({
  open,
  onClose,
  title,
  width = 600,
  children,
  showCloseButton = true,
}: ReusableModalProps) {
  const style = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width,
    bgcolor: "background.paper",
    borderRadius: "14px",
    boxShadow: 24,
    p: 4,
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        {title && (
          <h2 className="text-xl font-semibold mb-4">{title}</h2>
        )}

        <div>{children}</div>

        {showCloseButton && (
          <Button
            variant="contained"
            sx={{ mt: 3 }}
            onClick={onClose}
          >
            Close
          </Button>
        )}
      </Box>
    </Modal>
  );
}
