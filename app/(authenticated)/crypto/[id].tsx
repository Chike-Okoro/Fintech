import Colors from "@/constants/Colors";
import { defaultStyles } from "@/constants/Styles";
import { getCryptoInfo, getHistoricalCryptoData } from "@/services/apiCalls";
import { Ionicons } from "@expo/vector-icons";
import { useHeaderHeight } from "@react-navigation/elements";
import { Circle, useFont } from "@shopify/react-native-skia";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import * as Haptics from "expo-haptics";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  SharedValue,
  useAnimatedProps,
} from "react-native-reanimated";
import { CartesianChart, Line, useChartPressState } from "victory-native";
// Animated.addWhitelistedNativeProps({ text: true });
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

function ToolTip({ x, y }: { x: SharedValue<number>; y: SharedValue<number> }) {
  return <Circle cx={x} cy={y} r={8} color={Colors.primary} />;
}

const CryptoDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const headerHeight = useHeaderHeight();
  const { data: info } = useQuery({
    queryKey: ["info", id],
    queryFn: () => getCryptoInfo(id),
    enabled: !!id,
  });
  const { data: tickers = [] } = useQuery({
    queryKey: ["tickers"],
    queryFn: getHistoricalCryptoData,
  });
  const categories = ["Overview", "News", "Orders", "Transactions"];
  const [activeIndex, setActiveIndex] = useState(0);
  const font = useFont(require("@/assets/fonts/SpaceMono-Regular.ttf"));
  const { state, isActive } = useChartPressState({ x: 0, y: { price: 0 } });
  const chartData = tickers.map((item) => ({
    ...item,
    timestamp: new Date(item.timestamp).getTime(),
  }));

  useEffect(() => {
    console.log(isActive);
    if (isActive) Haptics.selectionAsync();
  }, [isActive]);

  const animatedText = useAnimatedProps(() => {
    return {
      text: `${state.y.price.value.value.toFixed(2)} €`,
      defaultValue: "",
    };
  });

  const animatedDateText = useAnimatedProps(() => {
    const date = new Date(state.x.value.value);
    return {
      text: `${date.toLocaleDateString()}`,
      defaultValue: "",
    };
  });
  return (
    <>
      <Stack.Screen options={{ title: info?.data[id].name }} />
      <SectionList
        style={{ marginTop: headerHeight }}
        contentInsetAdjustmentBehavior="automatic"
        keyExtractor={(i) => i.title}
        sections={[{ data: [{ title: "Chart" }] }]}
        renderSectionHeader={() => (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: Colors.background,
              borderBottomWidth: StyleSheet.hairlineWidth,
              borderBottomColor: Colors.lightGray,
              paddingHorizontal: 16,
              paddingBottom: 8,
            }}
          >
            {categories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={
                  activeIndex === index
                    ? styles.categoriesBtnActive
                    : styles.categoriesBtn
                }
                onPress={() => setActiveIndex(index)}
              >
                <Text
                  style={
                    activeIndex === index
                      ? styles.categoryTextActive
                      : styles.categoryText
                  }
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
        ListHeaderComponent={() => (
          <>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginHorizontal: 16,
              }}
            >
              <Text style={styles.subtitle}>{info?.data[id].symbol}</Text>
              <Image
                source={{ uri: info?.data[id].logo }}
                style={{ width: 60, height: 60 }}
              />
            </View>

            <View style={{ flexDirection: "row", gap: 10, margin: 12 }}>
              <TouchableOpacity
                style={[
                  defaultStyles.pillButtonSmall,
                  {
                    backgroundColor: Colors.primary,
                    flexDirection: "row",
                    gap: 16,
                  },
                ]}
              >
                <Ionicons name="add" size={24} color={"#fff"} />
                <Text style={[defaultStyles.buttonText, { color: "#fff" }]}>
                  Buy
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  defaultStyles.pillButtonSmall,
                  {
                    backgroundColor: Colors.primaryMuted,
                    flexDirection: "row",
                    gap: 16,
                  },
                ]}
              >
                <Ionicons name="arrow-back" size={24} color={Colors.primary} />
                <Text
                  style={[defaultStyles.buttonText, { color: Colors.primary }]}
                >
                  Receive
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        renderItem={({ item }) => (
          <>
            <View style={[defaultStyles.block, { height: 500 }]}>
              {!isActive && (
                <View>
                  <Text
                    style={{
                      fontSize: 30,
                      fontWeight: "bold",
                      color: Colors.dark,
                    }}
                  >
                    {tickers[tickers.length - 1]?.price.toFixed(2)}
                  </Text>
                  <Text style={{ fontSize: 18, color: Colors.gray }}>
                    Today
                  </Text>
                </View>
              )}
              {isActive && (
                <View>
                  <AnimatedTextInput
                    editable={false}
                    underlineColorAndroid={"transparent"}
                    style={{
                      fontSize: 30,
                      fontWeight: "bold",
                      color: Colors.dark,
                    }}
                    animatedProps={animatedText}
                  />
                  <AnimatedTextInput
                    editable={false}
                    underlineColorAndroid={"transparent"}
                    style={{ fontSize: 18, color: Colors.gray }}
                    animatedProps={animatedDateText}
                  />
                </View>
              )}
              <CartesianChart
                chartPressState={state}
                axisOptions={{
                  font,
                  tickCount: 5,
                  labelOffset: { x: -2, y: 0 },
                  labelColor: Colors.gray,
                  formatXLabel: (value) => {
                    if (!value) return "";
                    return format(new Date(value), "MM/yy");
                  },
                  formatYLabel: (v) => `${v} €`,
                }}
                data={chartData}
                xKey="timestamp"
                yKeys={["price"]}
              >
                {({ points }) => (
                  <>
                    <Line
                      points={points.price}
                      color={Colors.primary}
                      strokeWidth={3}
                    />
                    {isActive && (
                      <ToolTip
                        x={state.x.position}
                        y={state.y.price.position}
                      />
                    )}
                  </>
                )}
              </CartesianChart>
            </View>
            <View style={[defaultStyles.block, { marginTop: 20 }]}>
              <Text style={styles.subtitle}>Overview</Text>
              <Text style={styles.subtitle}>{info?.data[id].description}</Text>
            </View>
          </>
        )}
      />
    </>
  );
};

export default CryptoDetails;

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: Colors.gray,
  },
  categoryText: {
    fontSize: 14,
    color: Colors.gray,
  },
  categoryTextActive: {
    fontSize: 14,
    color: "#000",
  },
  categoriesBtn: {
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  categoriesBtnActive: {
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    backgroundColor: "#fff",
  },
});
