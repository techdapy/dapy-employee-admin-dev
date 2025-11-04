import { Badge } from "@mui/material";

const CounterBadge = ({ label, badgeColor, children = '' }) => (
  <Badge
    badgeContent={label ? label : null}
    color={badgeColor}
    overlap="circular"
    anchorOrigin={{ vertical: "center", horizontal: "right" }}
  >
    {children}
  </Badge>
);

export default CounterBadge;