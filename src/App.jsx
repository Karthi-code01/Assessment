import React from "react";
import { Tabs, Typography } from "antd";
import {
  CalculatorOutlined,
  NumberOutlined,
  OrderedListOutlined,
} from "@ant-design/icons";
import Program1 from "./Programs/Program1";
import Program2 from "./Programs/Program2";
import Program3 from "./Programs/Program3";
import Program4 from "./Programs/Program4";

const { TabPane } = Tabs;
const { Title } = Typography;

function App() {
  return (
    <div style={{ width: "90%", margin: "30px auto" }}>
      <Title level={2} style={{ textAlign: "center", marginBottom: 20 }}>
        🚀 Problem Solvers Playground
      </Title>

      <Tabs defaultActiveKey="1" centered size="large" tabBarGutter={50}>
        <TabPane
          tab={
            <span>
              <CalculatorOutlined /> Problem 1
            </span>
          }
          key="1"
        >
          <Program1 />
        </TabPane>
        <TabPane
          tab={
            <span>
              <NumberOutlined /> Problem 2
            </span>
          }
          key="2"
        >
          <Program2 />
        </TabPane>
        <TabPane
          tab={
            <span>
              <NumberOutlined /> Problem 3
            </span>
          }
          key="3"
        >
          <Program3 />
        </TabPane>
        <TabPane
          tab={
            <span>
              <OrderedListOutlined /> Problem 4
            </span>
          }
          key="4"
        >
          <Program4 />
        </TabPane>
      </Tabs>
    </div>
  );
}

export default App;
