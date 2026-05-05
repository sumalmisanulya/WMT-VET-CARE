import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Image, Dimensions } from "react-native";
import { COLORS } from "../theme/colors";

const { width } = Dimensions.get("window");

export default function LoadingScreen() {
  const jumpAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Jump animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(jumpAnim, {
          toValue: -50,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(jumpAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Fade in text
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ translateY: jumpAnim }] }}>
        <Image
          source={require("../../assets/loading-dog.png")}
          style={styles.dog}
          resizeMode="contain"
        />
      </Animated.View>
      
      <Animated.View style={[styles.textContainer, { opacity: fadeAnim }]}>
        <Text style={styles.title}>Lashura VetCare</Text>
        <Text style={styles.subtitle}>Caring for your best friends...</Text>
      </Animated.View>
      
      <View style={styles.footer}>
        <Text style={styles.loadingText}>Loading assets...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  dog: {
    width: width * 0.5,
    height: width * 0.5,
  },
  textContainer: {
    marginTop: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.primary,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginTop: 10,
    fontStyle: "italic",
  },
  footer: {
    position: "absolute",
    bottom: 50,
  },
  loadingText: {
    color: COLORS.textLight,
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
});
