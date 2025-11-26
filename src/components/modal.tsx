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
    width,
    maxWidth: "95%", // responsive on small screens
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    margin: "40px auto", // centers modal but allows page scroll
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: "block", // allow modal to follow page scroll
        overflow: "auto", // page scroll for tall modals
        top: 0,
        left: 0,
      }}
    //   disablePortal // render inline, not in a portal
    >
      <Box sx={style}>
        {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}

        <div>{children}</div>

        {showCloseButton && (
          <Button variant="contained" sx={{ mt: 3 }} onClick={onClose}>
            Close
          </Button>
        )}
      </Box>
    </Modal>
  );
}
