import { Box } from "@mui/material";

interface Segment {
  value: number;
  color: string;
}

interface Props {
  segments: Segment[];
  height?: number;
  borderRadius?: number;
}

export default function ProgressBar({
  segments = [],
  height = 12,
  borderRadius = 6,
}: Props) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  return (
    <Box
      sx={{
        width: "100%",
        height,
        borderRadius,
        overflow: "hidden",
        display: "flex",
        backgroundColor: "#e0e0e0",
      }}
    >
      {segments.map((seg, i) => (
        <Box
          key={i}
          sx={{
            width: `${(seg.value / total) * 100}%`,
            backgroundColor: seg.color,
            transition: "width 0.3s ease",
          }}
        />
      ))}
    </Box>
  );
}
