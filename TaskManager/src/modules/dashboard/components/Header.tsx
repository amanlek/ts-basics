import React from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

/*
DUMB COMPONENT (Presentational Component)

Responsibilities:
• Render the application header UI
• Display title and subtitle
• Receive data through props
• No state or business logic
*/

const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header
      style={{
        backgroundColor: "#1f2937",
        color: "#ffffff",
        padding: "1%",
        textAlign: "center",
        marginBottom: "4%"
      }}
    >
      <h1>{title}</h1>

      {subtitle && (
        <p style={{ fontSize: "14px", opacity: 0.8 }}>
          {subtitle}
        </p>
      )}
    </header>
  );
};

export default Header;