import * as React from "react";
import {
    List,
} from "react-admin";
import { useNavigate } from "react-router";
import {
    Box,
    Typography,
    Divider,
    Stack,
    IconButton,
    TextField,
    Card,
    CardContent,
    Chip,
    Button,
    Modal
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import FilterListIcon from "@mui/icons-material/FilterList";
// import CounterBadge from "../../components/counter-badge";
import DropdownMenu from "../../components/dropdown-menu";
import { useParams } from "react-router-dom";
import RoundedButton from "../../components/rounded-button";
import { unparse } from "papaparse";
import {
    Person,
    LockClock,
    FilterTiltShift,
} from "@mui/icons-material";
import EmployeeCreate from "./employee-create.tsx"

export const EmployeeList = () => {
    const navigate = useNavigate();
    // Statistics Data
    const stats = [
        // {
        //   label: "Employees",
        //   value: 100,
        //   icon: <Person sx={{ color: "#1976d2", fontSize: 28 }} />,
        //   status: 'normal'
        // },
        {
            label: "Active Employees",
            value: '80%',
            icon: <Person sx={{ color: "#4caf50", fontSize: 28 }} />,
            status: 'active'
        },
        {
            label: "Inactive Employees",
            value: '20%',
            icon: <Person sx={{ color: "#ff9800", fontSize: 28 }} />,
            status: 'inactive'
        },
        {
            label: "Total Time",
            value: '42hrs 30mins',
            icon: <LockClock sx={{ color: "#1976d2", fontSize: 28 }} />,
            status: 'normal'
        },
        {
            label: "Shift-level",
            value: "2",
            icon: <FilterTiltShift sx={{ color: "#1976d2", fontSize: 28 }} />,
            status: 'normal'
        },
        // {
        //   label: "Total transferred (Last 7 days)",
        //   value: "₦6,000,000",
        //   icon: <Money sx={{ color: "#1976d2", fontSize: 28 }} />,
        //   status: 'normal'
        // },
    ];

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        pt: 2,
        px: 4,
        pb: 3,
    };

    const handleExport = async () => {

        const csv = unparse(stats);
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const link = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = link;
        a.download = "salary_data.csv";
        a.click();
    };

    const { slug } = useParams<{ slug: string }>();
    // Employee Data
    const [searchQuery, setSearchQuery] = React.useState("");
    const employees = [
        {
            id: 1,
            name: "John Doe",
            phone: "+123-456-7890",
            status: 'Active',
            amount: 4000,
        },
        {
            id: 2,
            name: "Jane Smith",
            phone: "+123-456-7890",
            status: 'Inactive',
            amount: 3500,
        },
        {
            id: 3,
            name: "Michael Johnson",
            phone: "+123-456-7890",
            status: 'Active',
            amount: 4500,
        },
    ];

    // Filtered Activities
    const filteredEmployees = employees.filter((u) =>
        (u.name).toLowerCase().includes(searchQuery.toLowerCase())
    );
    return (
        <>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="child-modal-title"
                aria-describedby="child-modal-description"
            >
                <Box sx={{ ...style, width: 800 }}>
                    <h2 id="child-modal-title">Text in a child modal</h2>
                    {/* <p id="child-modal-description">
                        
                    </p> */}
                    <p><EmployeeCreate /></p>
                    <Button onClick={handleClose}>Close Child Modal</Button>
                </Box>
            </Modal>
            <List
                resource="employees"
                title={slug?.replace(/-/g, ' ').toUpperCase()}
                pagination={false}
                actions={false}
            >
                <Box sx={{ p: 2 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h5" fontWeight="bold" mb={4} mt={2}>
                            {slug?.replace(/-/g, ' ').toUpperCase()}
                        </Typography>
                        <Box>
                            <Typography variant="h5" fontWeight="bold" mb={4} mt={2} >
                                <RoundedButton text="Export" onClick={handleExport} />
                                <RoundedButton text="Create Employee" onClick={handleOpen} />
                            </Typography>
                        </Box>
                    </Box>

                    {/* Statistics */}
                    <Box>
                        <Grid container spacing={2} sx={{ mb: 3 }}>
                            {stats.map((item) => (
                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.label}>
                                    <Card
                                        sx={{
                                            p: 2,
                                            borderRadius: 1,
                                            boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                                            borderRight: item.status === 'active' ? '5px solid #4caf50' : item.status === 'inactive' ? '5px solid #ff9800' : item.status === 'normal' ? '5px solid #1976d2' : '#ff9800',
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
                    </Box>

                    <Box sx={{ width: "100%", p: 2, mb: 4, bgcolor: "#FFFFFF", borderRadius: 1 }}>
                        {/* Billing periods */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                            <Typography variant="h6" fontWeight="bold">
                                Employees
                            </Typography>
                            <IconButton>
                                <FilterListIcon />
                            </IconButton>
                        </Stack>
                        <Divider />
                        <Stack mt={2}>

                            {/* Search filter for units */}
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
                        </Stack>

                        {filteredEmployees.length > 0 ? (
                            filteredEmployees.map((employee, index) => (
                                <Box
                                    key={index}
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    py={1.5}
                                    borderBottom="1px solid #eee"
                                >
                                    <Stack direction="row" spacing={2} alignItems="center">
                                        {/* <FileCopyIcon color="primary" /> */}
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="40" height="40" rx="20" fill="#F1F7FF" />
                                            <path d="M27.8975 15.8525L22.6475 10.6025C22.5421 10.497 22.3991 10.4376 22.25 10.4375H13.25C12.9019 10.4375 12.5681 10.5758 12.3219 10.8219C12.0758 11.0681 11.9375 11.4019 11.9375 11.75V28.25C11.9375 28.5981 12.0758 28.9319 12.3219 29.1781C12.5681 29.4242 12.9019 29.5625 13.25 29.5625H26.75C27.0981 29.5625 27.4319 29.4242 27.6781 29.1781C27.9242 28.9319 28.0625 28.5981 28.0625 28.25V16.25C28.0624 16.1009 28.003 15.9579 27.8975 15.8525ZM22.8125 12.3575L26.1425 15.6875H22.8125V12.3575ZM26.75 28.4375H13.25C13.2003 28.4375 13.1526 28.4177 13.1174 28.3826C13.0823 28.3474 13.0625 28.2997 13.0625 28.25V11.75C13.0625 11.7003 13.0823 11.6526 13.1174 11.6174C13.1526 11.5823 13.2003 11.5625 13.25 11.5625H21.6875V16.25C21.6875 16.3992 21.7468 16.5423 21.8523 16.6477C21.9577 16.7532 22.1008 16.8125 22.25 16.8125H26.9375V28.25C26.9375 28.2997 26.9177 28.3474 26.8826 28.3826C26.8474 28.4177 26.7997 28.4375 26.75 28.4375ZM23.5625 20.75C23.5625 20.8992 23.5032 21.0423 23.3977 21.1477C23.2923 21.2532 23.1492 21.3125 23 21.3125H17C16.8508 21.3125 16.7077 21.2532 16.6023 21.1477C16.4968 21.0423 16.4375 20.8992 16.4375 20.75C16.4375 20.6008 16.4968 20.4577 16.6023 20.3523C16.7077 20.2468 16.8508 20.1875 17 20.1875H23C23.1492 20.1875 23.2923 20.2468 23.3977 20.3523C23.5032 20.4577 23.5625 20.6008 23.5625 20.75ZM23.5625 23.75C23.5625 23.8992 23.5032 24.0423 23.3977 24.1477C23.2923 24.2532 23.1492 24.3125 23 24.3125H17C16.8508 24.3125 16.7077 24.2532 16.6023 24.1477C16.4968 24.0423 16.4375 23.8992 16.4375 23.75C16.4375 23.6008 16.4968 23.4577 16.6023 23.3523C16.7077 23.2468 16.8508 23.1875 17 23.1875H23C23.1492 23.1875 23.2923 23.2468 23.3977 23.3523C23.5032 23.4577 23.5625 23.6008 23.5625 23.75Z" fill="#006BFF" />
                                        </svg>
                                        <Stack>
                                            <Typography>{employee.name}</Typography>
                                            <Typography color="text.secondary">
                                                {employee.phone}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                    <Box>
                                        <Typography variant="h6" sx={{ textAlign: "center" }}>
                                            ₦{employee.amount.toLocaleString()}
                                        </Typography>
                                        <Stack direction="row" alignItems="right">
                                            <Box sx={{ display: 'flex', gap: 5, pt: 1 }}>
                                                <Chip
                                                    label={
                                                        employee.status == 'Active' ? 'Active'
                                                            : (employee.status == 'Inactive' ? 'Inactive' : 'Issue')
                                                    }
                                                    color={
                                                        employee.status == 'Active' ? 'success'
                                                            : (employee.status == 'Inactive' ? 'primary' : 'error')
                                                    }
                                                    size="small"
                                                />
                                            </Box>
                                            <DropdownMenu
                                                actions={[
                                                    { label: "View", onClick: () => navigate(`/employer/employee/${employee.id}`) },
                                                    { label: "Edit", onClick: () => console.log("Edit clicked") },
                                                    { label: "Remove", onClick: () => console.log("Remove clicked") },
                                                ]}
                                            />
                                        </Stack>
                                    </Box>
                                </Box>
                            ))
                        ) : (
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ textAlign: "center", py: 2 }}
                            >
                                No units found.
                            </Typography>
                        )}
                    </Box>
                </Box>
            </List>
        </>
    );
};
