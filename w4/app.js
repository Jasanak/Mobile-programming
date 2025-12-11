import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Modal,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from "react-native";

export default function HomePage() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [courseName, setCourseName] = useState("");

  const handleAdd = () => {
    if (!courseName.trim()) {
      Alert.alert("Empty Field", "Please enter a course name!");
      return;
    }
    Alert.alert("Success", `Course "${courseName}" added!`);
    setCourseName("");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.navbar}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/4264/4264858.png",
            }}
            style={styles.logo}
          />
          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3917/3917768.png",
              }}
              style={styles.hamburger}
            />
          </TouchableOpacity>
        </View>

        <Modal visible={menuVisible} transparent animationType="slide">
          <TouchableOpacity
            style={styles.modalOverlay}
            onPress={() => setMenuVisible(false)}
          >
            <View style={styles.menu}>
              <Text style={styles.menuTitle}>Menu</Text>

              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>My Groups</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem}>
                <Text style={styles.menuText}>Settings</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>

        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <Text style={styles.heading}>Splitify – Course Splitter</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter online course name..."
            value={courseName}
            onChangeText={setCourseName}
          />

          <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
            <Text style={styles.addBtnText}>Add Course</Text>
          </TouchableOpacity>

          <Text style={styles.subHeading}>Course Categories</Text>

          <View style={[styles.card, { backgroundColor: "#FFE6E6" }]}>
            <Text style={styles.cardTitle}>E-Books</Text>
            <Text style={styles.cardDesc}>Split cost of study materials</Text>
          </View>

          <View style={[styles.card, { backgroundColor: "#E6F2FF" }]}>
            <Text style={styles.cardTitle}>Software Tools</Text>
            <Text style={styles.cardDesc}>
              Expenses for IDEs, cloud, plugins
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: "#FFF4E6" }]}>
            <Text style={styles.cardTitle}>Subscriptions</Text>
            <Text style={styles.cardDesc}>
              Udemy, Coursera, Pluralsight shared subscriptions
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: "#E9FFE6" }]}>
            <Text style={styles.cardTitle}>Workshops</Text>
            <Text style={styles.cardDesc}>
              Live masterclasses and online workshop fees
            </Text>
          </View>
        </ScrollView>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDF0FF",
  },

  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#FFFFFF",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  logo: {
    width: 42,
    height: 42,
  },

  hamburger: {
    width: 30,
    height: 30,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },

  menu: {
    width: "60%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    height: "100%",
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },

  menuTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#333",
  },

  menuItem: {
    paddingVertical: 14,
  },

  menuText: {
    fontSize: 18,
    color: "#444",
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 25,
    textAlign: "center",
    color: "#2C2C54",
  },

  subHeading: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 30,
    marginLeft: 18,
    color: "#2C2C54",
  },

  input: {
    marginHorizontal: 18,
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    elevation: 4,
    fontSize: 16,
  },

  addBtn: {
    backgroundColor: "#5568FE",
    marginHorizontal: 18,
    marginTop: 12,
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
    elevation: 5,
  },

  addBtnText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  card: {
    marginHorizontal: 18,
    marginTop: 18,
    padding: 18,
    borderRadius: 14,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#222",
  },

  cardDesc: {
    fontSize: 15,
    color: "#444",
    marginTop: 6,
  },
});
