import {
    List,
    Title,
  } from "react-admin";
  import { 
    useNavigate, 
    useLocation,
    useParams
  } from "react-router";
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
    Button,
    Menu, 
    MenuItem,
    LinearProgress
  } from "@mui/material";
  import FilterListIcon from "@mui/icons-material/FilterList";
  import {
    Money,
    ContactPhoneSharp
  } from "@mui/icons-material";
  import RoundedButton from "../../components/rounded-button";
  import { unparse } from "papaparse";
  import ProgressBar from "../../components/progress-bar";
  import Dot from "../../components/dot";
  
  export const UnitEmployeeProfileList = () => {
    const navigate = useNavigate();
    const employeeInfo = {
      name: "John Doe",
      dapyAccount: "090909090",
      phone: "08012345678",
      workNumber: "08087654321",
      address: "Chike Obi, 15 Awolowo Road, Lagos 101233",
      lastSeen: "8:30AM, 11 Feb 2025",
      workingHours: [
        { day: 'Wednesday', date: "2025-02-10", hours: 8 },
        { day: 'Tuesday', date: "2025-02-11", hours: 7.5 },
        { day: 'Monday', date: "2025-02-12", hours: 8 },
        { day: 'Wednesday', date: "2025-02-13", hours: 6 },
        { day: 'Wednesday', date: "2025-02-14", hours: 8 },
      ]
    };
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

    const { pathname } = useLocation();
    const isActive = (path) => pathname.startsWith(path);
    const { id } = useParams();
  
    return (
      <Box sx={{ p: 2 }}>
        {/* <Title title={employeeInfo.name} /> */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" fontWeight="bold" mb={4} mt={2}>
              {employeeInfo.name} 
              <Chip
                label="Active"
                color= "success"
                size="small"
                sx={{ mt: "0 !immportant", ml: 2 }}
                style={{ marginTop: "0 !immportant" }}
              />
            </Typography>
            <Box>
              <Typography mb={4} mt={2} >
                  {/* <RoundedButton text="Export" onClick={handleExport}  /> */}
                  <svg style={{ paddingTop: "9px", marginRight: "3px"}} width="24" height="24" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.8981 9.90375L10.9537 8.58437L10.9456 8.58062C10.7928 8.51524 10.626 8.48901 10.4605 8.50428C10.2949 8.51956 10.1358 8.57587 9.9975 8.66812C9.98121 8.67888 9.96556 8.69056 9.95062 8.70312L8.42937 10C7.46562 9.53187 6.47062 8.54437 6.0025 7.59312L7.30125 6.04875C7.31375 6.03312 7.32562 6.0175 7.33687 6.00062C7.42714 5.86268 7.48191 5.70457 7.4963 5.54035C7.5107 5.37614 7.48427 5.21091 7.41937 5.05937V5.05187L6.09625 2.1025C6.01046 1.90454 5.86295 1.73963 5.67574 1.63239C5.48853 1.52516 5.27166 1.48135 5.0575 1.5075C4.2106 1.61894 3.43324 2.03485 2.87058 2.67756C2.30793 3.32026 1.99847 4.1458 2 5C2 9.9625 6.0375 14 11 14C11.8542 14.0015 12.6797 13.6921 13.3224 13.1294C13.9651 12.5668 14.3811 11.7894 14.4925 10.9425C14.5187 10.7284 14.475 10.5116 14.3679 10.3244C14.2607 10.1372 14.096 9.98963 13.8981 9.90375ZM11 13C8.87898 12.9977 6.84549 12.1541 5.3457 10.6543C3.84591 9.1545 3.00231 7.12102 3 5C2.99765 4.38968 3.21753 3.79937 3.61858 3.33931C4.01964 2.87926 4.57444 2.58091 5.17937 2.5C5.17913 2.50249 5.17913 2.505 5.17937 2.5075L6.49187 5.445L5.2 6.99125C5.18689 7.00633 5.17497 7.02242 5.16437 7.03937C5.07032 7.18369 5.01514 7.34987 5.00419 7.52178C4.99324 7.6937 5.02689 7.86553 5.10187 8.02062C5.66812 9.17875 6.835 10.3369 8.00562 10.9025C8.16185 10.9768 8.33468 11.0093 8.50721 10.9968C8.67975 10.9843 8.8461 10.9272 8.99 10.8312C9.00604 10.8204 9.02148 10.8088 9.03625 10.7962L10.5556 9.5L13.4931 10.8156C13.4931 10.8156 13.4981 10.8156 13.5 10.8156C13.4201 11.4214 13.1222 11.9773 12.662 12.3794C12.2019 12.7814 11.611 13.0021 11 13Z" fill="#353E4B"/>
                  </svg> 
                  {employeeInfo.phone}
              </Typography>
            </Box>
        </Box>

        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography  mb={4}>
              <Typography component="span" variant="body1" mr={4}>
                Dapy Account: {employeeInfo.dapyAccount} 
              </Typography>
              <Typography component="span" variant="body1">
                Work Number: {employeeInfo.workNumber}
              </Typography>
            </Typography>
            <Box>
              <Typography>
                  <RoundedButton text="Deactivate user" color="error" onClick={handleExport}  />
              </Typography>
            </Box>
        </Box>
        <Divider />

        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'flex-start', 
            mb: 2,
            backgroundColor: '#FFFFFF', 
            borderRadius: 1, 
            p: 2
          }}
        >
            <MenuItem
              onClick={() => {navigate('/time-tracking')}}
              sx={{
                color: isActive("/employer/employee/id/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/id/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/id/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Time Tracking
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/basic-details')}}
              sx={{
                color: isActive("/basic-details") ? "primary.main" : "inherit",
                fontWeight: isActive("/basic-details") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/basic-details") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Basic Details
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/salary')}}
              sx={{
                color: isActive("/salary") ? "primary.main" : "inherit",
                fontWeight: isActive("/salary") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/salary") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Salary
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/employment-details')}}
              sx={{
                color: isActive("/employment-details") ? "primary.main" : "inherit",
                fontWeight: isActive("/employment-details") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employment-details") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Employment Details
            </MenuItem>
            {/* <MenuItem
              onClick={() => {navigate('/message')}}
              sx={{
                color: isActive("/message") ? "primary.main" : "inherit",
                fontWeight: isActive("/message") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/message") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Message
            </MenuItem> */}
            <MenuItem
              onClick={() => {navigate('/direct-deposit')}}
              sx={{
                color: isActive("/direct-deposit") ? "primary.main" : "inherit",
                fontWeight: isActive("/direct-deposit") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/direct-deposit") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Direct Deposit
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/dapy-card')}}
              sx={{
                color: isActive("/dapy-card") ? "primary.main" : "inherit",
                fontWeight: isActive("/dapy-card") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/dapy-card") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              DapyCard Details
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/dapyme-credit')}}
              sx={{
                color: isActive("/dapyme-credit") ? "primary.main" : "inherit",
                fontWeight: isActive("/dapyme-credit") ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/dapyme-credit") ? "3px solid" : "none",
                mx: 1,
              }}
            >
              DapyMe Credit
            </MenuItem>
        </Box>
  
        <Box>
          <Box sx={{ width: "100%", p: 2, mb: 4, bgcolor: "#FFFFFF", borderRadius: 1 }}>
            <Box
              sx={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                mb: 2
              }}
            >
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
              <Box>
                <RoundedButton text="Download Report" onClick={handleExport}  />
              </Box>
            </Box>
              
  
              {/* Info cards */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "40% 60%" },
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
                      gap: 2,
                      textAlign: "left",
                      px: 6,
                    }}
                  >
                    
                    <Box sx={{ pt: 2 }}>
                      <Typography variant="h3" sx={{ color: "#374151", fontWeight: 600 }}>
                        07:54:00
                      </Typography>
                    </Box>
                    <Box component="span" sx={{ fontSize: "1.5rem", pt: 3.5 }}>
                      <Typography variant="subtitle1" sx={{ color: "#4B5563", fontWeight: 500 }}>
                        <span style={{ paddingLeft: "2px"}}>time logged</span>
                      </Typography>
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
                      textAlign: "center",
                      pt: 5,
                      px: 6,
                    }}
                  >
                    <Box component="span" sx={{ fontSize: "1.5rem" }}>
                      <ProgressBar
                        segments={[
                          { value: 45, color: "#4CAF50" },   // green
                          { value: 5, color: "#FFC107" }, // yellow
                          { value: 20, color: "#F44336" },    // red
                          { value: 30, color: "#DDDDDD" },    // grey
                        ]}
                      />
                      <Box sx={{ pt: 2, display: "flex", justifyContent: "space-between"}}>
                        <Typography sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                          <Box>
                            <Dot color="#4CAF50" size={10} /> 
                            <span>Active</span>
                          </Box>
                          <Box>
                            <Dot color="#F44336" size={10} /> 
                            <span>Issue</span>
                          </Box>
                          <Box>
                            <Dot color="#FFC107" size={10} /> 
                            <span>Break</span>
                          </Box>
                          <Box>
                            <Dot color="#DDDDDD" size={10} /> 
                            <span>Time left</span>
                          </Box>
                        </Typography>
                        <Typography variant="subtitle1">Time left: 0:04:00</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "40% 60%" },
                  gap: 2,
                  mt: 2
                }}
              >
                <Card
                  sx={{
                    borderRadius: 4,
                    // boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.05)",
                    bgcolor: "#FAFAFA",
                    p: 0
                  }}
                >
                  <CardContent 
                    sx={{ 
                      display: "flex", 
                      justifyContent: "space-between", 
                      gap: 2,
                      pt: 4,
                      px: 6,
                    }}
                  >
                    <Typography variant="subtitle1">
                    <span style={{ paddingLeft: "2px"}}>Working hours</span>
                    </Typography>
                    <Typography variant="subtitle1">
                      8:00AM-16:00PM
                    </Typography>
                  </CardContent>
                </Card>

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
                      textAlign: "left",
                      width: "100%",
                      px: 6,
                    }}
                  >
                    <Typography variant="subtitle1" 
                      sx={{ width: "10%", pl: 1 }}
                    >
                      <span>
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="40" height="40" rx="8" fill="#F1F7FF"/>
                          <path d="M26.75 29H22.1131C22.892 28.3045 23.6266 27.5608 24.3125 26.7734C26.8859 23.8138 28.25 20.6938 28.25 17.75C28.25 15.562 27.3808 13.4635 25.8336 11.9164C24.2865 10.3692 22.188 9.5 20 9.5C17.812 9.5 15.7135 10.3692 14.1664 11.9164C12.6192 13.4635 11.75 15.562 11.75 17.75C11.75 20.6938 13.1103 23.8138 15.6875 26.7734C16.3734 27.5608 17.1079 28.3045 17.8869 29H13.25C13.0511 29 12.8603 29.079 12.7197 29.2197C12.579 29.3603 12.5 29.5511 12.5 29.75C12.5 29.9489 12.579 30.1397 12.7197 30.2803C12.8603 30.421 13.0511 30.5 13.25 30.5H26.75C26.9489 30.5 27.1397 30.421 27.2803 30.2803C27.421 30.1397 27.5 29.9489 27.5 29.75C27.5 29.5511 27.421 29.3603 27.2803 29.2197C27.1397 29.079 26.9489 29 26.75 29ZM13.25 17.75C13.25 15.9598 13.9612 14.2429 15.227 12.977C16.4929 11.7112 18.2098 11 20 11C21.7902 11 23.5071 11.7112 24.773 12.977C26.0388 14.2429 26.75 15.9598 26.75 17.75C26.75 23.1153 21.5497 27.5938 20 28.8125C18.4503 27.5938 13.25 23.1153 13.25 17.75ZM23.75 17.75C23.75 17.0083 23.5301 16.2833 23.118 15.6666C22.706 15.0499 22.1203 14.5693 21.4351 14.2855C20.7498 14.0016 19.9958 13.9274 19.2684 14.0721C18.541 14.2167 17.8728 14.5739 17.3483 15.0983C16.8239 15.6228 16.4667 16.291 16.3221 17.0184C16.1774 17.7458 16.2516 18.4998 16.5355 19.1851C16.8193 19.8703 17.2999 20.456 17.9166 20.868C18.5333 21.2801 19.2583 21.5 20 21.5C20.9946 21.5 21.9484 21.1049 22.6517 20.4017C23.3549 19.6984 23.75 18.7446 23.75 17.75ZM17.75 17.75C17.75 17.305 17.882 16.87 18.1292 16.5C18.3764 16.13 18.7278 15.8416 19.139 15.6713C19.5501 15.501 20.0025 15.4564 20.439 15.5432C20.8754 15.63 21.2763 15.8443 21.591 16.159C21.9057 16.4737 22.12 16.8746 22.2068 17.311C22.2936 17.7475 22.249 18.1999 22.0787 18.611C21.9084 19.0222 21.62 19.3736 21.25 19.6208C20.88 19.868 20.445 20 20 20C19.4033 20 18.831 19.7629 18.409 19.341C17.9871 18.919 17.75 18.3467 17.75 17.75Z" fill="#006BFF"/>
                        </svg> 
                      </span>
                    </Typography>
                    <Box sx={{ width: "90%" }}>
                      <Typography variant="subtitle1">
                        {employeeInfo.address}
                      </Typography>
                      <Typography sx={{ color: "#ooo" }} variant="subtitle1">
                        <span style={{color: "#006BFF"}}>{employeeInfo.lastSeen}</span>
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
            </Box>
          </Box>
        </Box>
  
        <List
          resource="employee"
          pagination={false} 
          actions={false}
        >
          <Box sx={{ p: 2}}>
            <Box sx={{ width: "100%", p: 2, mb: 4, bgcolor: "#FFFFFF", borderRadius: 1 }}>
              {/* Billing periods */}
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight="bold">
                  Working Hours
                </Typography>
                <IconButton>
                  <FilterListIcon />
                </IconButton>
              </Stack>
              <Divider />
  
              {employeeInfo.workingHours.map((workingHour, i) => (
                <Box
                  key={i}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  py={1.5}
                  borderBottom="1px solid #eee"
                >
                  <Stack direction="row" alignItems="center">
                    {/* <FileCopyIcon color="primary" /> */}
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="40" height="40" rx="20" fill="#F1F7FF"/>
                      <path d="M29.75 20.8119C29.5907 22.6643 28.9056 24.4328 27.7753 25.9091C26.645 27.3854 25.1166 28.5083 23.3699 29.1455C21.6232 29.7827 19.7308 29.9077 17.9154 29.506C16.1001 29.1042 14.4372 28.1923 13.1224 26.8776C11.8077 25.5628 10.8958 23.9 10.494 22.0846C10.0923 20.2692 10.2173 18.3768 10.8545 16.6301C11.4917 14.8834 12.6146 13.355 14.0909 12.2247C15.5672 11.0944 17.3357 10.4093 19.1881 10.25C19.2866 10.2419 19.3858 10.2532 19.4799 10.2834C19.574 10.3136 19.6612 10.362 19.7366 10.4259C19.812 10.4898 19.8741 10.5679 19.9192 10.6558C19.9644 10.7437 19.9919 10.8396 20 10.9381C20.0081 11.0366 19.9968 11.1357 19.9666 11.2298C19.9364 11.3239 19.888 11.4112 19.8241 11.4866C19.7602 11.562 19.6821 11.624 19.5942 11.6692C19.5063 11.7144 19.4104 11.7419 19.3119 11.75C17.744 11.8847 16.2472 12.4644 14.9976 13.421C13.748 14.3775 12.7976 15.671 12.2583 17.1494C11.7189 18.6277 11.613 20.2293 11.953 21.7658C12.293 23.3023 13.0648 24.7097 14.1775 25.8225C15.2903 26.9352 16.6977 27.707 18.2342 28.047C19.7707 28.387 21.3723 28.2811 22.8506 27.7417C24.329 27.2024 25.6225 26.252 26.5791 25.0024C27.5356 23.7528 28.1153 22.256 28.25 20.6881C28.2664 20.4892 28.3612 20.3049 28.5134 20.1759C28.6657 20.0469 28.863 19.9836 29.0619 20C29.2608 20.0164 29.4451 20.1111 29.5741 20.2634C29.7031 20.4157 29.7664 20.6129 29.75 20.8119ZM19.25 14.75V20C19.25 20.1989 19.329 20.3897 19.4697 20.5303C19.6103 20.671 19.8011 20.75 20 20.75H25.25C25.4489 20.75 25.6397 20.671 25.7803 20.5303C25.921 20.3897 26 20.1989 26 20C26 19.8011 25.921 19.6103 25.7803 19.4697C25.6397 19.329 25.4489 19.25 25.25 19.25H20.75V14.75C20.75 14.5511 20.671 14.3603 20.5303 14.2197C20.3897 14.079 20.1989 14 20 14C19.8011 14 19.6103 14.079 19.4697 14.2197C19.329 14.3603 19.25 14.5511 19.25 14.75ZM23 12.5C23.2225 12.5 23.44 12.434 23.625 12.3104C23.81 12.1868 23.9542 12.0111 24.0394 11.8055C24.1245 11.5999 24.1468 11.3737 24.1034 11.1555C24.06 10.9373 23.9528 10.7368 23.7955 10.5795C23.6382 10.4222 23.4377 10.315 23.2195 10.2716C23.0013 10.2282 22.7751 10.2505 22.5695 10.3356C22.3639 10.4208 22.1882 10.565 22.0646 10.75C21.941 10.935 21.875 11.1525 21.875 11.375C21.875 11.6734 21.9935 11.9595 22.2045 12.1705C22.4155 12.3815 22.7016 12.5 23 12.5ZM26.375 14.75C26.5975 14.75 26.815 14.684 27 14.5604C27.185 14.4368 27.3292 14.2611 27.4144 14.0555C27.4995 13.8499 27.5218 13.6237 27.4784 13.4055C27.435 13.1873 27.3278 12.9868 27.1705 12.8295C27.0132 12.6722 26.8127 12.565 26.5945 12.5216C26.3763 12.4782 26.1501 12.5005 25.9445 12.5856C25.7389 12.6708 25.5632 12.815 25.4396 13C25.316 13.185 25.25 13.4025 25.25 13.625C25.25 13.9234 25.3685 14.2095 25.5795 14.4205C25.7905 14.6315 26.0766 14.75 26.375 14.75ZM28.625 18.125C28.8475 18.125 29.065 18.059 29.25 17.9354C29.435 17.8118 29.5792 17.6361 29.6644 17.4305C29.7495 17.2249 29.7718 16.9987 29.7284 16.7805C29.685 16.5623 29.5778 16.3618 29.4205 16.2045C29.2632 16.0472 29.0627 15.94 28.8445 15.8966C28.6263 15.8532 28.4001 15.8755 28.1945 15.9606C27.9889 16.0458 27.8132 16.19 27.6896 16.375C27.566 16.56 27.5 16.7775 27.5 17C27.5 17.2984 27.6185 17.5845 27.8295 17.7955C28.0405 18.0065 28.3266 18.125 28.625 18.125Z" fill="#006BFF"/>
                    </svg>

                    <Stack>
                      <Typography>{workingHour.day}</Typography>
                      <Typography color="text.secondary">
                        {workingHour.date}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="row" alignItems="center">
                    <Stack alignItems="right">
                      <Typography variant="h6" sx={{ textAlign: "right" }}>
                        {workingHour.hours}hrs
                      </Typography>
                      <Chip
                        label="Completed"
                        color="success"
                        size="small"
                      />
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Box>
          </Box>
        </List>
      </Box>
    );
  };
  