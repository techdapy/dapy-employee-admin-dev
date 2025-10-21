import * as React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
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
  Search,
  AccessTime,
  ErrorOutline,
} from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";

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

  return (
    <Box sx={{ mt: 3 }}>
      {/* Search Bar for Dashboard */}
      {/* <Box sx={{ mb: 3 }}>
        <TextField
          placeholder="Search"
          variant="outlined"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
          }}
          sx={{
            borderRadius: 3,
            backgroundColor: "#fff",
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
            },
          }}
        />
      </Box> */}

      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.label}>
            <Card
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                p: 2,
                borderRadius: 3,
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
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

      {/* Activities Section */}
      <Card sx={{ borderRadius: 3, boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
            Activities
          </Typography>

          {/* Search filter for activities */}
          <TextField
                placeholder="Search"
                variant="outlined"
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                slots={{
                    input: "input", 
                }}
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