import {useRef,useEffect} from "react";
import { View, StyleSheet, Animated } from "react-native";
const AnimatedProgress = ({ level }) => {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: level,
      duration: 700,
      useNativeDriver: false,
    }).start();
  }, [level]);

  const width = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  const getLevelColor = (value) => {
    if (value > 60) return "#4CAF50";
    if (value > 20) return "#FFC107";
    return "#F44336";
  };

  return (
    <View style={styles.progressBackground}>
      <Animated.View
        style={[
          styles.progressFill,
          {
            width,
            backgroundColor: getLevelColor(level),
          },
        ]}
      />
    </View>
  );
};

export default AnimatedProgress;


const styles=StyleSheet.create({



     progressBackground: {
        height: 10,
        borderRadius: 20,
        backgroundColor: "#E2E8F0",
        marginTop: 8,
        overflow: "hidden",
    },
     progressFill: {
        height: 10,
        borderRadius: 20,
        backgroundColor: "#22C55E",
    },
})