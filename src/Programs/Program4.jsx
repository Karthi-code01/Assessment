import React, { useState } from "react";
import { Card, Input, Button, Typography } from "antd";
import { OrderedListOutlined } from "@ant-design/icons";

const { Title } = Typography;

function Program4() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState({});

  const calculateMultiples = () => {
    let numbers = input
      .split(",")
      .map((num) => parseInt(num.trim()))
      .filter((num) => !isNaN(num));

    let countMap = {};
    for (let i = 1; i <= 9; i++) {
      countMap[i] = numbers.filter((num) => num % i === 0).length;
    }
    setResult(countMap);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 20 }}>
      <Card style={{ width: 500, textAlign: "center" }} bordered hoverable>
        <Title level={3}>
          <OrderedListOutlined /> Multiples Counter
        </Title>

        <Input
          placeholder="Enter numbers separated by commas (e.g. 2,4,5,9)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ marginBottom: 15 }}
        />

        <Button type="primary" block onClick={calculateMultiples}>
          Calculate
        </Button>

        {Object.keys(result).length > 0 && (
          <pre
            style={{
              marginTop: 20,
              textAlign: "left",
              background: "#f9f9f9",
              padding: 10,
              borderRadius: 5,
            }}
          >
            {JSON.stringify(result, null, 2)}
          </pre>
        )}
      </Card>
    </div>
  );
}

export default Program4;
