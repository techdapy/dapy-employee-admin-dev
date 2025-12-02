import { Typography, IconButton } from "@mui/material";
import {
  Download as DownloadIcon,
  CheckCircle,
  Cancel,
} from "@mui/icons-material";
import {
  List,
  Datagrid,
  TextField,
  DateField,
  EditButton,
  Show,
  SimpleShowLayout,
  FunctionField,
  BooleanField,
  ReferenceField,
  NumberField,
  ReferenceInput,
  AutocompleteInput,
  useNotify,
  useDataProvider,
} from "react-admin";

const invoiceFilters = [
  <ReferenceInput
    source="companyId"
    reference="companies"
    label="Company"
    alwaysOn
  >
    <AutocompleteInput optionText="name" />
  </ReferenceInput>,
];

const PDFDownloadField = ({ record }: { record: any }) => {
  const notify = useNotify();
  const dataProvider = useDataProvider();

  const handleDownload = async () => {
    try {
      // Use the custom downloadFile method from the extended data provider
      const response = await (dataProvider as any).downloadFile("invoices", {
        id: record.id,
        filename: `invoice-${record.invoiceNumber}.pdf`,
      });

      // Create download link
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = response.filename || `${record.invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      notify("PDF downloaded successfully", { type: "success" });
    } catch (error) {
      notify("Failed to download PDF", { type: "error" });
      console.error("PDF download error:", error);
    }
  };

  if (!record?.pdfData) {
    return <span>No PDF available</span>;
  }

  return (
    <IconButton
      onClick={handleDownload}
      color="primary"
      title="Download PDF"
      size="small"
    >
      <DownloadIcon />
    </IconButton>
  );
};

export const InvoiceList = () => (
  <List filters={invoiceFilters} filterDefaultValues={{}}>
    <Datagrid sort={{ field: "createdAt", order: "DESC" }}>
      <ReferenceField source="companyId" reference="companies" label="Company">
        <TextField source="name" />
      </ReferenceField>
      <ReferenceField source="unitId" reference="units" label="Unit">
        <TextField source="name" />
      </ReferenceField>
      <TextField source="invoiceNumber" label="Invoice Number" />
      <DateField source="createdAt" locales="en-NG" />
      <NumberField
        source="totalAmount"
        label="Total Amount"
        locales="en-NG"
        options={{ style: "currency", currency: "NGN" }}
      />
      <FunctionField
        source="isPaid"
        label="Paid"
        render={(record) => (
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {record.isPaid ? (
              <CheckCircle style={{ color: "#4caf50" }} />
            ) : (
              <Cancel style={{ color: "#f44336" }} />
            )}
          </div>
        )}
      />{" "}
      <FunctionField
        label="PDF Download"
        render={(record) => <PDFDownloadField record={record} />}
      />
      <DateField source="billingPeriodStart" locales="en-NG" />
      <DateField source="billingPeriodEnd" locales="en-NG" />
      <EditButton />
    </Datagrid>
  </List>
);

export const InvoiceShow = () => (
  <Show>
    <SimpleShowLayout>
      <div style={{ display: "flex", gap: 32 }}>
        <SimpleShowLayout>
          <Typography variant="h6" gutterBottom>
            General Info
          </Typography>
          <ReferenceField
            source="companyId"
            reference="companies"
            label="Company"
          >
            <TextField source="name" />
          </ReferenceField>
          <ReferenceField source="unitId" reference="units" label="Unit">
            <TextField source="name" />
          </ReferenceField>
          <TextField source="invoiceNumber" label="Invoice Number" />
          <FunctionField
            source="isPaid"
            label="Paid"
            render={(record) => (
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                {record.isPaid ? (
                  <CheckCircle style={{ color: "#4caf50" }} />
                ) : (
                  <Cancel style={{ color: "#f44336" }} />
                )}
              </div>
            )}
          />
          <DateField source="createdAt" locales="en-NG" label="Issue Date" />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <Typography variant="h6" gutterBottom>
            Billing Period
          </Typography>
          <DateField source="billingPeriodStart" locales="en-NG" />
          <DateField source="billingPeriodEnd" locales="en-NG" />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <Typography variant="h6" gutterBottom>
            Amounts
          </Typography>
          <NumberField
            label="Total Cash Out"
            source="totalCashOut"
            locales="en-NG"
            options={{ style: "currency", currency: "NGN" }}
          />
          <NumberField
            label="Total Employee Benefit Fees"
            source="totalEmployeeBenefitFees"
            locales="en-NG"
            options={{ style: "currency", currency: "NGN" }}
          />
          <NumberField
            label="Grand Total"
            source="totalAmount"
            locales="en-NG"
            options={{ style: "currency", currency: "NGN" }}
          />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <Typography variant="h6" gutterBottom>
            Actions
          </Typography>
          <FunctionField
            label="PDF Download"
            render={(record) => <PDFDownloadField record={record} />}
          />
        </SimpleShowLayout>
        <div style={{ flexGrow: 2 }}></div>
      </div>
    </SimpleShowLayout>
  </Show>
);
