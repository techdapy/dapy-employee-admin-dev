import {
    SimpleForm,
    TextInput,
    NumberInput,
    Toolbar,
    SaveButton,
    Button,
  } from "react-admin";
  import {
    Box,
    Typography,
    Divider,
  } from "@mui/material";
  import Grid from "@mui/material/Grid2";
  import { Header } from "../../components/employee/header";
  
  export const EmployeeBasicDetails = () => {
    const employeeInfo = {
      name: "John Doe",
      dapyAccount: "090909090",
      workNumber: "0808000000",
      email: "test@test.com",
      workId: '00123',
      phone: "08012345678",
      joinedDate: "1st Jan 2023",
      bankAccount: "1234567890",
      bankName: "Stanbic Bank",
    };
  
    return (
      <Box sx={{ p: 2 }}>
        <Header />
              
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

          <Box>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Employee Information
            </Typography>
            <Divider />

            <SimpleForm
              record={employeeInfo}
              toolbar={
                <Toolbar
                  sx={{
                    justifyContent: "flex-end",
                    mt: 3,
                    p: 0,
                  }}
                >
                  <Button
                    label="Reject"
                    sx={{
                      borderRadius: "50px",
                      textTransform: "none",
                      px: 5,
                      py: 1,
                      ml: 1, 
                      backgroundColor: "#000000",
                      color: "#FFFFFF",
                      fontWeight: '500',
                      fontSize: '0.875rem',
                      letterSpacing: '0.02857em',
                    }}
                  /> 

                  <SaveButton
                    alwaysEnable
                    label="Save Changes"
                    sx={{
                      borderRadius: "50px", 
                      textTransform: "none", 
                      px: 3, 
                      ml: 1, 
                    }}
                  />

                </Toolbar>
              }
            >
              {/* Personal Details Section */}
              <Box sx={{ mb: 3, width: "60%" }}>
                <Typography
                  variant="subtitle1"
                  sx={{ mb: 1, fontWeight: 600, color: "text.secondary" }}
                >
                  Personal Details
                </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <TextInput source="name" label="Full Name" fullWidth />
                    <TextInput source="workNumber" label="Work Phone Number" fullWidth />
                    <TextInput source="email" label="Email" fullWidth />
                    <NumberInput source="workId" label="Work ID" disabled fullWidth />
                  </Grid>
              </Box>

              {/* Bank Details Section */}
              <Box sx={{ mb: 3, width: "60%" }}>
                <Typography
                  variant="subtitle1"
                  sx={{ mb: 1, fontWeight: 600, color: "text.secondary" }}
                >
                  Bank Details
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <TextInput source="joinedDate" label="Joined Date" fullWidth />
                  <TextInput source="bankName" label="Bank Name" fullWidth />
                  <TextInput source="bankAccount" label="Bank Account" fullWidth />
                </Grid>
              </Box>
            </SimpleForm>
          </Box>
        </Box>
        
      </Box>
    );
  };
  