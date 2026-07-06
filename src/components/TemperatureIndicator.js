import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

const TemperatureIndicator = ({
  temperature = 0,
  connected = false,
}) => {
  const [displayTemp, setDisplayTemp] = useState(0);

  useEffect(() => {
    if (!connected) {
      setDisplayTemp(0);
      return;
    }

    const target = Number(temperature) || 0;
    let current = 0;

    const interval = setInterval(() => {
      current += 1;

      if (current >= target) {
        setDisplayTemp(target);
        clearInterval(interval);
      } else {
        setDisplayTemp(current);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [temperature, connected]);

  const getColor = (temp) => {
    if (temp < 15) return "#3B82F6"; // Blue
    if (temp < 35) return "#16A34A"; // Green
    if (temp < 50) return "#F59E0B"; // Orange
    return "#DC2626"; // Red
  };

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <MaterialCommunityIcons
        name="thermometer"
        size={18}
        color={getColor(displayTemp)}
      />

      <Text
        style={{
          marginLeft: 8,
          fontSize: 15,
          fontWeight: "600",
          color: "#334155",
        }}
      >
        {connected ? `${displayTemp}°C` : "--"}
      </Text>
    </View>
  );
};

export default TemperatureIndicator;