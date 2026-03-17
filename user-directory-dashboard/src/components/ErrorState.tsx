import { Alert, Button, Card } from "antd";

interface ErrorStateProps {
  message?: string;
  description: string;
  onRetry?: () => void;
}

const ErrorState = ({
  message = "Something went wrong",
  description,
  onRetry,
}: ErrorStateProps) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "60vh",
        padding: "16px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "500px",
          borderRadius: "12px",
        }}
      >
        <Alert
          message={message}
          description={description}
          type="error"
          closable
          action={
            onRetry && (
              <Button type="primary" size="small" onClick={onRetry}>
                Retry
              </Button>
            )
          }
        />
      </Card>
    </div>
  );
};

export default ErrorState;
