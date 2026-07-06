import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

const BatteryLevel = ({ level = 0, connected }) => {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (!connected) {
            setDisplay(0);
            return;
        }

        let start = 0;
        const end = Number(level) || 0;

        const interval = setInterval(() => {
            start += 2;

            if (start >= end) {
                setDisplay(end);
                clearInterval(interval);
            } else {
                setDisplay(start);
            }
        }, 15);

        return () => clearInterval(interval);
    }, [level, connected]);

    const getIcon = (val) => {
        if (val > 80) return "battery";
        if (val > 60) return "battery-80";
        if (val > 40) return "battery-60";
        if (val > 20) return "battery-40";
        if (val > 5) return "battery-20";
        return "battery-alert";
    };

    const getColor = (val) => {
        if (val > 60) return "#16A34A";
        if (val > 20) return "#F59E0B";
        return "#DC2626";
    };

    return (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
            <MaterialCommunityIcons
                name={getIcon(display)}
                size={18}
                color={getColor(display)}
            />

            <Text style={{ marginLeft: 8, fontWeight: "600" }}>
                {connected ? `${display}%` : "--"}
            </Text>
        </View>
    );
};

export default BatteryLevel;