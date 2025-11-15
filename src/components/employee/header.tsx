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
MenuItem,
} from "@mui/material";
import { 
    useNavigate, 
    useLocation,
    useParams
} from "react-router";
import RoundedButton from "../../components/rounded-button";
import { unparse } from "papaparse";

export const Header = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const isActive = (path) => pathname.startsWith(path);
    const { id } = useParams();
    const employeeInfo = {
      name: "John Doe",
      dapyAccount: "090909090",
      phone: "0808004444",
      workNumber: "0808000000",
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

    return (
    <>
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
                  <RoundedButton text="Deactivate user" color="error" />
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
              onClick={() => {navigate('/employer/employee/'+id)}}
              sx={{
                color: isActive("/employer/employee/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Time Tracking
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/employer/employee/basic-details/'+id)}}
              sx={{
                color: isActive("/employer/employee/basic-details/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/basic-details/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/basic-details/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Basic Details
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/employer/employee/salary/'+id)}}
              sx={{
                color: isActive("/employer/employee/salary/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/salary/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/salary/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Salary
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/employer/employee/employment-info/'+id)}}
              sx={{
                color: isActive("/employer/employee/employment-info/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/employment-info/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/employment-info/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Employment Details
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/employer/employee/message/'+id)}}
              sx={{
                color: isActive("/employer/employee/message/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/message/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/message/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Message
            </MenuItem>
            <MenuItem
              onClick={() => {navigate('/employer/employee/direct-deposit/'+id)}}
              sx={{
                color: isActive("/employer/employee/direct-deposit/"+id) ? "primary.main" : "inherit",
                fontWeight: isActive("/employer/employee/direct-deposit/"+id) ? "bold" : "normal",
                borderRadius: 1,
                borderBottom: isActive("/employer/employee/direct-deposit/"+id) ? "3px solid" : "none",
                mx: 1,
              }}
            >
              Direct Deposit
            </MenuItem>
            {/* <MenuItem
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
            </MenuItem> */}
        </Box>
    </>
    );
}