import {
  List,
} from "react-admin";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  Stack,
  IconButton,
  ButtonGroup, 
  Button
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import FilterListIcon from "@mui/icons-material/FilterList";
import FileCopyIcon from "@mui/icons-material/FileCopy";

export const SalaryList = () => (
  <List 
    title="Salaries" 
    pagination={false} 
    actions={false}
  >
    <Box sx={{ p: 2}}>
      {/* Summary Section */}
      <Grid container spacing={2} mb={4} >
        <Grid size={{ xs: 12, sm: 12, md: 6 }}>
          <Card sx={{ borderRadius: 1 }}>
            <CardContent>
              <Stack alignItems="left">
              <DescriptionOutlinedIcon color="primary" sx={{ fontSize: "1.2rem"}}/>
              <br />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    ₦XXXXXXXXXX
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total invoice <InfoOutlinedIcon fontSize="small"/>
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid  size={{ xs: 12, sm: 12, md: 6 }}>
          <Card sx={{ borderRadius: 1 }}>
            <CardContent>
              <Stack alignItems="left" spacing={3.5}>
                <CalendarTodayIcon color="primary" sx={{ fontSize: "1.2rem"}} />
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    Feb 2025
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active billing period
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ width: "100%", p: 2, mb: 4, bgcolor: "#FFFFFF", borderRadius: 1 }}>
        {/* Time range buttons */}
        <ButtonGroup
          sx={{
            display: "flex",
            justifyContent: "left",
            mb: 2,
            "& .MuiButton-root": {
              textTransform: "none",
              borderRadius: "30px !important",
              backgroundColor: "#F9F9FB",
              borderColor: "#F9F9FB",
              color: "#9CA3AF",
              fontWeight: 500,
              px: 6,
              py: 1,
              minWidth: 60,
              "&.Mui-selected, &:hover": {
                backgroundColor: "#374151",
                color: "#fff",
              },
            },
          }}
        >
          <Button sx={{ mx: 1}}>W</Button>
          <Button sx={{ mx: 1}}>2W</Button>
          <Button sx={{ mx: 1}}>3W</Button>
          <Button sx={{ mx: 1}} className="Mui-selected">M</Button>
        </ButtonGroup>

        {/* Info cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2,
          }}
        >
          {/* Hours worked */}
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.05)",
              border: "1px solid #E5E7EB",
            }}
          >
            <CardContent 
              sx={{ 
                display: "flex", 
                justifyContent: "space-between", 
                gap: 2,
              }}
            >
              <Box component="span" sx={{ fontSize: "1.5rem", pt: 3.5 }}>
                <Typography variant="subtitle1" sx={{ color: "#4B5563", fontWeight: 500 }}>
                ⏰ <span style={{ paddingLeft: "2px"}}>Hours worked</span>
                </Typography>
              </Box>
              <Box sx={{ pt: 1 }}>
                <Typography variant="h6" sx={{ color: "#374151", fontWeight: 600 }}>
                  300:00
                </Typography>
                <Typography variant="body2" sx={{ color: "#6B7280" }}>
                  out of 350:00{" "}
                </Typography>
                <Box component="span" sx={{ color: "#F97316", fontWeight: 500 }}>
                    left 50:00
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Salary */}
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.05)",
              border: "1px solid #E5E7EB",
            }}
          >
            <CardContent 
              sx={{ 
                display: "flex", 
                justifyContent: "space-between",  
                gap: 2 
              }}
            >
              <Box component="span" sx={{ fontSize: "1.5rem", pt: 3.5 }}>
                <Typography variant="subtitle1" sx={{ color: "#4B5563", fontWeight: 500 }}>
                👛 <span style={{ paddingLeft: "2px"}}>Total salary to pay</span>
                </Typography>
              </Box>
              <Box sx={{ pt: 1 }}>
                <Typography variant="h6" sx={{ color: "#374151", fontWeight: 700 }}>
                  ₦200,000
                </Typography>
                <Typography variant="body2" sx={{ color: "#6B7280" }}>
                  out of ₦300,000{" "}
                </Typography>
                <Box component="span" sx={{ color: "#F97316", fontWeight: 500 }}>
                  left ₦100,000
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
      
      <Box sx={{ width: "100%", p: 2, mb: 4, bgcolor: "#FFFFFF", borderRadius: 1 }}>
        {/* Billing periods */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" fontWeight="bold">
            Billing periods
          </Typography>
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Stack>
        <Divider />

        {[
          { month: "Feb 2025", amount: "₦455", status: "Pending" },
          { month: "Jan 2025", amount: "₦455", status: "Completed" },
          { month: "Dec 2024", amount: "₦455", status: "Completed" },
        ].map((period, i) => (
          <Box
            key={i}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            py={1.5}
            borderBottom="1px solid #eee"
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <FileCopyIcon color="primary" />
              <Typography>{period.month}</Typography>
            </Stack>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography fontWeight="bold">{period.amount}</Typography>
              <Chip
                label={period.status}
                color={period.status === "Completed" ? "success" : "warning"}
                size="small"
              />
            </Stack>
          </Box>
        ))}
      </Box>
    </Box>
  </List>
);
