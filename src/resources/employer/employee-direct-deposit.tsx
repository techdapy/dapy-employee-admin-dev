import { Title } from "react-admin";
import {
  Box,
  Typography,
} from "@mui/material";
import { Header } from "../../components/employee/header";

export const DirectDeposit = () => {
  // const employeeInfo = {
  //   name: "John Doe",
  //   dapyAccount: "090909090",
  //   workNumber: "0808000000",
  //   email: "test@test.com",
  //   workId: '00123',
  //   phone: "08012345678",
  //   joinedDate: "1st Jan 2023",
  //   bankAccount: "1234567890",
  //   bankName: "Stanbic Bank",
  // };
  const record = {
    activationDate: "1st Jan 2023",
    directDeposit: "Direct Deposit",
    amount: "150,000.00",
  };

  const Row = ({ label, value }) => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      {/* Label */}
      <Typography
        sx={{
          fontSize: "14px",
          color: "text.secondary",
          fontWeight: 500,
          width: "30%",
        }}
      >
        {label}
      </Typography>

      {/* Value box */}
      <Box
        sx={{
          backgroundColor: "#f9f9fb",
          p: 2,
          borderRadius: "12px",
          fontSize: "15px",
          color: "#1f2937",
          width: "70%",
        }}
      >
        {value}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ p: 2 }}>
      <Title title="Employee Direct Deposit" />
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
        <Box
          sx={{
            backgroundColor: "#ffffff",
            p: 3,
            borderRadius: "16px",
            boxShadow: "0 0 0 1px #f0f0f0",
            width: "60%",
          }}
        >
          <Row label="Activation date" value={record.activationDate} />
          <Row label="Direct deposit" value={record.directDeposit} />
          <Row label="Amount" value={`₦${record.amount}`} />
        </Box>
      </Box>
    </Box>
  );
};
