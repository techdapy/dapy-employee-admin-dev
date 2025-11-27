import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";

interface ActionItem {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
}

interface DropdownMenuProps {
  actions: ActionItem[];
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ actions }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton onClick={handleClick}>
        <MoreVertIcon fontSize="medium" color="action" />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        {actions.map((action, index) => {
          // If href exists, render MenuItem as <a>
          if (action.href) {
            return (
              <MenuItem
                key={index}
                component="a"
                href={action.href}
                target={action.target}
                rel="noopener noreferrer"
                onClick={handleClose} // close menu
              >
                {action.label}
              </MenuItem>
            );
          }

          // Otherwise render normally with onClick
          return (
            <MenuItem
              key={index}
              onClick={() => {
                action.onClick?.();
                handleClose();
              }}
            >
              {action.label}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

export default DropdownMenu;