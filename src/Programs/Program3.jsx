import React, { useState } from "react";
import { Card, InputNumber, Button, Typography } from "antd";
import { NumberOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

function Program3() {
  const [input, setInput] = useState(1);
  const [series, setSeries] = useState([]);

  const generateSeries = () => {
    let n = input % 2 === 0 ? input - 1 : input;

    let limit = 2 * n - 1;
    let result = [];

    for (let i = 1; i <= limit; i += 2) {
      result.push(i);
    }

    setSeries(result);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
      <Card style={{ width: 420, textAlign: "center" }} bordered hoverable>
        <Title level={3}>
          <NumberOutlined /> Custom Odd Series
        </Title>

        <InputNumber
          min={1}
          style={{ width: "100%", marginBottom: 15 }}
          placeholder="Enter a value"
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

export default Program3;
