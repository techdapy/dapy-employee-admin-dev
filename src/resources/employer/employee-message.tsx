import {
  Title,
  SimpleForm,
  TextInput,
  useNotify,
  useDataProvider,
  SaveButton,
  Toolbar
} from "react-admin";
import {
  Box,
  Button,
} from "@mui/material";
import { Header } from "../../components/employee/header";

export const Message = () => {
  const notify = useNotify();
  const dataProvider = useDataProvider();

  const handleSave = async (values: any) => {
    try {
      // Example: send to API
      await dataProvider.create("messages", { data: values });
      notify("Message sent successfully", { type: "success" });
    } catch (error) {
      notify("Error sending message", { type: "error" });
    }
  };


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
        <Box sx={{ width: '60%', p: 3, bgcolor: "#fff", borderRadius: 2, boxShadow: 1 }}>
          <SimpleForm
            onSubmit={handleSave}
            toolbar={
              <Toolbar sx={{ justifyContent: "flex-end", p: 0 }}>
                <SaveButton label="Send" />
              </Toolbar>
            }
          >
            <TextInput
              source="title"
              label="Title"
              placeholder="Title here"
              fullWidth
            />
            <TextInput
              source="email"
              label="Email"
              defaultValue="tom.martin@gmail.com"
              fullWidth
              disabled
            />
            <TextInput
              source="message"
              label="Message"
              multiline
              rows={5}
              fullWidth
              sx={{ minHeight: 120 }}
            />
            <Button
              variant="outlined"
              component="label"
              sx={{ mt: 2 }}
            >
              Upload image
              <input type="file" hidden />
            </Button>
          </SimpleForm>
        </Box>
      </Box>
    </Box>
  );
};
