import Colors from "@/constants/Colors";
import { defaultStyles } from "@/constants/Styles";
import { getCryptoInfo, getLatestListings } from "@/services/apiCalls";
import { Ionicons } from "@expo/vector-icons";
import { useHeaderHeight } from "@react-navigation/elements";
import { useQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const CryptoPage = () => {
  const headerHeight = useHeaderHeight();

  const listings = useQuery({
    queryKey: ["listings"],
    queryFn: getLatestListings,
  });

  const ids = listings.data?.data.map((listing) => listing.id).join(",");

  const { data: info } = useQuery({
    queryKey: ["info", ids],
    queryFn: () => getCryptoInfo(ids!),
    enabled: !!ids,
  });

  return (
    <ScrollView
      contentContainerStyle={{ paddingTop: headerHeight }}
      style={{ backgroundColor: Colors.background }}
    >
      <Text style={defaultStyles.sectionHeader}>Latest Crypto</Text>
      <View style={defaultStyles.block}>
        {listings.data?.data.map((listing) => (
          <Link href={`/crypto/${listing.id}`} asChild key={listing.id}>
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", gap: 14 }}
            >
              <Image
                source={{ uri: info?.data[listing.id].logo }}
                width={40}
                height={40}
              />
              <View style={{ gap: 6, flex: 1 }}>
                <Text style={{ color: Colors.dark, fontWeight: "600" }}>
                  {listing.name}
                </Text>
                <Text style={{ color: Colors.gray }}>{listing.symbol}</Text>
              </View>
              <View style={{ gap: 6, alignItems: "flex-end" }}>
                <Text>{listing.quote.EUR.price.toFixed(2)} €</Text>
                <View style={{ flexDirection: "row", gap: 4 }}>
                  <Ionicons
                    name={
                      listing.quote.EUR.percent_change_1h > 0
                        ? "caret-up"
                        : "caret-down"
                    }
                    color={
                      listing.quote.EUR.percent_change_1h > 0 ? "green" : "red"
                    }
                    size={16}
                  />
                  <Text
                    style={{
                      color:
                        listing.quote.EUR.percent_change_1h > 0
                          ? "green"
                          : "red",
                    }}
                  >
                    {listing.quote.EUR.percent_change_1h.toFixed(2)}%
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
};

export default CryptoPage;

const styles = StyleSheet.create({});
