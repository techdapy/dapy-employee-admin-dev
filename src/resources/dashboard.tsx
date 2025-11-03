import * as React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import {
  CheckCircle,
  Error,
  Home,
  Description,
  AccessTime,
  ErrorOutline,
} from "@mui/icons-material";
import { ChartContainer } from '@mui/x-charts/ChartContainer';
import { BarPlot } from '@mui/x-charts/BarChart';
import { ChartsXAxis } from '@mui/x-charts/ChartsXAxis';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';

const Dashboard = () => {
  // Statistics Data
  const stats = [
    {
      label: "Employees active",
      value: 125,
      icon: <CheckCircle sx={{ color: "#4caf50", fontSize: 28 }} />,
    },
    {
      label: "Issues",
      value: 5,
      icon: <Error sx={{ color: "#f44336", fontSize: 28 }} />,
    },
    {
      label: "Employees Inactive",
      value: 20,
      icon: <Home sx={{ color: "#ff9800", fontSize: 28 }} />,
    },
    {
      label: "Total invoice",
      value: "₦XXXXXXXX",
      icon: <Description sx={{ color: "#1976d2", fontSize: 28 }} />,
    },
  ];

  // Activities Data
  const [searchQuery, setSearchQuery] = React.useState("");
  const activities = [
    {
      id: 1,
      name: "Tom Smith",
      message: "finished his shift",
      date: "29 Feb 2025",
      timeAgo: "3h ago",
      icon: <AccessTime sx={{ color: "#1976d2" }} />,
    },
    {
      id: 2,
      name: "Tom Smith",
      message: "started his shift",
      date: "29 Feb 2025",
      timeAgo: "3h ago",
      icon: <CheckCircle sx={{ color: "#4caf50" }} />,
    },
    {
      id: 3,
      name: "Anna Jablonsky",
      message: "started her shift",
      date: "29 Feb 2025",
      timeAgo: "3h ago",
      icon: <CheckCircle sx={{ color: "#4caf50" }} />,
    },
    {
      id: 4,
      name: "Ralph Essmay",
      message: "is unable to be located",
      date: "29 Feb 2025",
      timeAgo: "3h ago",
      icon: <ErrorOutline sx={{ color: "#f44336" }} />,
    },
  ];

  // Filtered Activities
  const filteredActivities = activities.filter((a) =>
    (a.name + " " + a.message).toLowerCase().includes(searchQuery.toLowerCase())
  );

  //Chart data
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  currentDate.setMonth(currentDate.getMonth()-1);
  const previousMonth = currentDate.toLocaleString('default', { month: 'long' });

  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  const monthTotalWithdrawals = [400, 300, 200, 500];

  const months = ['Jan', 'Feb', 'Mar', 'April', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const yearTotalWithdrawals = [2400, 3300, 35200, 345500, 23400, 45600, 67800, 89000, 123400, 234500, 0, 0];

  return (
    <Box sx={{ p: 2 }} title="Dashboard">

      <Typography variant="h5" fontWeight="bold" mb={4} mt={2}>
        Company Name
      </Typography>

      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.label}>
            <Card
              sx={{
                p: 2,
                borderRadius: 1,
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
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

      {/* Charts */}
      <Box sx={{ mb: 4, width: '100%'}}>
        <Card 
          sx={{ 
            borderRadius: 1, 
            boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
            mb:3
          }}
        >
            <Typography variant="h6" fontWeight="bold" mb={2} sx={{ pl: 2, pt:2 }}>
              {previousMonth + ', ' + currentYear} Withdrawal Overview.
            </Typography>
            <Divider sx={{ mb: 2, mt: 2 }} />
            <Box sx={{ display:"flex", justifyContent:"space-between" }}>
              <Box sx={{ width: '60%' }}>
                <ChartContainer
                  width={650}
                  height={600}
                  series={[
                    {
                      type: 'bar',
                      label: 'Withdrawals',
                      data: monthTotalWithdrawals,
                      valueFormatter: (v) => `${v}`,
                    },
                  ]}
                  xAxis={[{ scaleType: 'band', data: weeks }]}
                  yAxis={[{ label: 'Amount' }]}
                  sx={{ width: '100%' }}
                >
                  <BarPlot />
                  <ChartsXAxis />
                  <ChartsYAxis />
                </ChartContainer>
              </Box>
              <Box sx={{ width: '38%' }}>
                <Typography>Chart decsription</Typography>
              </Box>
            </Box>
            
        </Card>

        <Card 
          sx={{ 
            borderRadius: 1, 
            boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
            width: '100%'
          }}
        >
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              {currentYear} Withdrawal Overview.
            </Typography>
            <Divider sx={{ mb: 2, mt: 2 }} />
            <ChartContainer
              width={1000}
              height={600}
              series={[
                {
                  type: 'bar',
                  label: 'Withdrawals',
                  data: yearTotalWithdrawals,
                  valueFormatter: (v) => `${v}`,
                  color: '#1976d2',
                },
              ]}
              xAxis={[{ scaleType: 'band', data: months }]}
              yAxis={[{ label: 'Amount' }]}
              sx={{ width: '100%' }}
            >
              <BarPlot />
              <ChartsXAxis />
              <ChartsYAxis />
            </ChartContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Activities Section */}
      <Card sx={{ borderRadius: 1, boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
            Activities
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {/* Search filter for activities */}
          <TextField
                placeholder="Search"
                variant="outlined"
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                    mb: 2,
                    width: "30%",
                    height: 40,
                    "& .MuiOutlinedInput-root": { borderRadius: 3 },
                  }}
            />

          {/* List */}
          <List>
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  <ListItem
                    secondaryAction={
                      <Typography variant="body2" color="text.secondary">
                        {activity.timeAgo}
                      </Typography>
                    }
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ backgroundColor: "transparent" }}>
                        {activity.icon}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body1">
                          <strong>{activity.name}</strong> {activity.message}
                        </Typography>
                      }
                      secondary={activity.date}
                    />
                  </ListItem>
                  {index < filteredActivities.length - 1 && <Divider />}
                </React.Fragment>
              )) 
            ) : (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: "center", py: 2 }}
              >
                No activities found.
              </Typography>
            )}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;