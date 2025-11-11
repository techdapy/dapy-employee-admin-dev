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
// import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
// import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import FilterListIcon from "@mui/icons-material/FilterList";
import {
  Money,
} from "@mui/icons-material";
import RoundedButton from "../../components/rounded-button";
import { unparse } from "papaparse";

export const SalaryList = () => {
  // Statistics Data
  const stats = [
    {
      label: "Net Earnings / Payroll Reconciliation Report",
      value: '₦6,000,000',
      icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
      status: 'normal'
    },
    {
      label: "Net Salary",
      value: '₦12,000,000',
      icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
      status: 'normal'
    },
    {
      label: "Repayments",
      value: '₦8,000,000',
      icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
      status: 'normal'
    },
    {
      label: "Billing & Invoice (Feb, 2025)",
      value: "₦1,000,000",
      icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
      status: 'normal'
    },
    {
      label: "Total invoice",
      value: "₦6,000,000",
      icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
      status: 'normal'
    },
    {
      label: "Active billing period",
      value: "Feb 2025",
      icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
      status: 'normal'
    },
  ];

  const handleExport = async () => {

    const csv = unparse(stats);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const link = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = link;
    a.download = "salary_data.csv";
    a.click();
  };

  return (
    <Box sx={{ p: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" fontWeight="bold" mb={4} mt={2}>
              Salary
          </Typography>
          <Box>
            <Typography variant="h5" fontWeight="bold" mb={4} mt={2} >
                <RoundedButton text="Export" onClick={handleExport}  />
            </Typography>
          </Box>
      </Box>
      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
          {stats.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.label}>
              <Card
                sx={{
                  p: 2,
                  borderRadius: 1,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                  borderRight: item.status === 'active' ? '5px solid #4caf50' : item.status === 'inactive' ? '5px solid #ff9800' : item.status === 'normal' ? '5px solid #1976d2' : '#ff9800' ,
                }}
              >
                <Box
                  sx={{
                    display: "grid",
                    alignItems: "left",
                    width: 40,
                    height: 40,
                    mr: 2,
                  }}
                >
                  {item.icon}
                </Box>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="h5" fontWeight="bold" color="text.primary">
                    {item.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
      </Grid>

      <Box>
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
                    display: "block", 
                    // justifyContent: "space-between", 
                    gap: 2,
                    textAlign: "center"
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
                    display: "block", 
                    // justifyContent: "space-between",  
                    gap: 2,
                    textAlign: "center"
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
      </Box>

      <List 
        title="Salary" 
        pagination={false} 
        actions={false}
      >
        <Box sx={{ p: 2}}>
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
                  {/* <FileCopyIcon color="primary" /> */}
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="40" height="40" rx="20" fill="#F1F7FF"/>
                    <path d="M27.8975 15.8525L22.6475 10.6025C22.5421 10.497 22.3991 10.4376 22.25 10.4375H13.25C12.9019 10.4375 12.5681 10.5758 12.3219 10.8219C12.0758 11.0681 11.9375 11.4019 11.9375 11.75V28.25C11.9375 28.5981 12.0758 28.9319 12.3219 29.1781C12.5681 29.4242 12.9019 29.5625 13.25 29.5625H26.75C27.0981 29.5625 27.4319 29.4242 27.6781 29.1781C27.9242 28.9319 28.0625 28.5981 28.0625 28.25V16.25C28.0624 16.1009 28.003 15.9579 27.8975 15.8525ZM22.8125 12.3575L26.1425 15.6875H22.8125V12.3575ZM26.75 28.4375H13.25C13.2003 28.4375 13.1526 28.4177 13.1174 28.3826C13.0823 28.3474 13.0625 28.2997 13.0625 28.25V11.75C13.0625 11.7003 13.0823 11.6526 13.1174 11.6174C13.1526 11.5823 13.2003 11.5625 13.25 11.5625H21.6875V16.25C21.6875 16.3992 21.7468 16.5423 21.8523 16.6477C21.9577 16.7532 22.1008 16.8125 22.25 16.8125H26.9375V28.25C26.9375 28.2997 26.9177 28.3474 26.8826 28.3826C26.8474 28.4177 26.7997 28.4375 26.75 28.4375ZM23.5625 20.75C23.5625 20.8992 23.5032 21.0423 23.3977 21.1477C23.2923 21.2532 23.1492 21.3125 23 21.3125H17C16.8508 21.3125 16.7077 21.2532 16.6023 21.1477C16.4968 21.0423 16.4375 20.8992 16.4375 20.75C16.4375 20.6008 16.4968 20.4577 16.6023 20.3523C16.7077 20.2468 16.8508 20.1875 17 20.1875H23C23.1492 20.1875 23.2923 20.2468 23.3977 20.3523C23.5032 20.4577 23.5625 20.6008 23.5625 20.75ZM23.5625 23.75C23.5625 23.8992 23.5032 24.0423 23.3977 24.1477C23.2923 24.2532 23.1492 24.3125 23 24.3125H17C16.8508 24.3125 16.7077 24.2532 16.6023 24.1477C16.4968 24.0423 16.4375 23.8992 16.4375 23.75C16.4375 23.6008 16.4968 23.4577 16.6023 23.3523C16.7077 23.2468 16.8508 23.1875 17 23.1875H23C23.1492 23.1875 23.2923 23.2468 23.3977 23.3523C23.5032 23.4577 23.5625 23.6008 23.5625 23.75Z" fill="#006BFF"/>
                  </svg>
                  <Typography>{period.month}</Typography>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Stack spacing={2} alignItems="right">
                    <Typography fontWeight="bold" sx={{ textAlign: "right" }}>
                      {period.amount}
                    </Typography>
                    <Chip
                      label={period.status}
                      color={period.status === "Completed" ? "success" : "warning"}
                      size="small"
                      sx={{ mt: "0 !immportant" }}
                      style={{ marginTop: "0 !immportant" }}
                    />
                  </Stack>
                  <Box>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.0306 7.71938L14.7806 2.46938C14.7109 2.39975 14.6282 2.34454 14.5371 2.3069C14.4461 2.26926 14.3485 2.24992 14.25 2.25H5.25C4.85218 2.25 4.47064 2.40804 4.18934 2.68934C3.90804 2.97064 3.75 3.35218 3.75 3.75V20.25C3.75 20.6478 3.90804 21.0294 4.18934 21.3107C4.47064 21.592 4.85218 21.75 5.25 21.75H18.75C19.1478 21.75 19.5294 21.592 19.8107 21.3107C20.092 21.0294 20.25 20.6478 20.25 20.25V8.25C20.2501 8.15148 20.2307 8.05391 20.1931 7.96286C20.1555 7.87182 20.1003 7.78908 20.0306 7.71938ZM15 4.81031L17.6897 7.5H15V4.81031ZM18.75 20.25H5.25V3.75H13.5V8.25C13.5 8.44891 13.579 8.63968 13.7197 8.78033C13.8603 8.92098 14.0511 9 14.25 9H18.75V20.25ZM14.7806 14.4694C14.8504 14.539 14.9057 14.6217 14.9434 14.7128C14.9812 14.8038 15.0006 14.9014 15.0006 15C15.0006 15.0986 14.9812 15.1962 14.9434 15.2872C14.9057 15.3783 14.8504 15.461 14.7806 15.5306L12.5306 17.7806C12.461 17.8504 12.3783 17.9057 12.2872 17.9434C12.1962 17.9812 12.0986 18.0006 12 18.0006C11.9014 18.0006 11.8038 17.9812 11.7128 17.9434C11.6217 17.9057 11.539 17.8504 11.4694 17.7806L9.21937 15.5306C9.07864 15.3899 8.99958 15.199 8.99958 15C8.99958 14.801 9.07864 14.6101 9.21937 14.4694C9.36011 14.3286 9.55098 14.2496 9.75 14.2496C9.94902 14.2496 10.1399 14.3286 10.2806 14.4694L11.25 15.4397V11.25C11.25 11.0511 11.329 10.8603 11.4697 10.7197C11.6103 10.579 11.8011 10.5 12 10.5C12.1989 10.5 12.3897 10.579 12.5303 10.7197C12.671 10.8603 12.75 11.0511 12.75 11.25V15.4397L13.7194 14.4694C13.789 14.3996 13.8717 14.3443 13.9628 14.3066C14.0538 14.2688 14.1514 14.2494 14.25 14.2494C14.3486 14.2494 14.4462 14.2688 14.5372 14.3066C14.6283 14.3443 14.711 14.3996 14.7806 14.4694Z" fill="#525F6F"/>
                    </svg>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Box>
        </Box>
      </List>
    </Box>
  );
};
