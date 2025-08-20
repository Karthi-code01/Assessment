import React, { useState } from "react";
import { Card, InputNumber, Button, Typography } from "antd";
import { NumberOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

function Program2() {
  const [input, setInput] = useState(1);
  const [series, setSeries] = useState([]);

  const generateSeries = () => {
    let result = [];
    for (let i = 0; i < input; i++) {
      result.push(1 + i * 2);
    }
    setSeries(result);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
      <Card style={{ width: 420, textAlign: "center" }} bordered hoverable>
        <Title level={3}>
          <NumberOutlined /> Odd Number Series
        </Title>

        <InputNumber
          min={1}
          style={{ width: "100%", marginBottom: 15 }}
          placeholder="Enter number of terms"
          value={input}
          onChange={(value) => setInput(value)}
        />

        <Button type="primary" block onClick={generateSeries}>
          Generate
        </Button>

        {series.length > 0 && (
          <Paragraph style={{ marginTop: 20, fontSize: 16 }}>
            🔢 Series: {series.join(", ")}
          </Paragraph>
        )}
      </Card>
    </div>
  );
}

export default Program2;
