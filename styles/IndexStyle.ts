import { StyleSheet } from "react-native";
export default StyleSheet.create({
  // Whole screen container
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f6f7fb",
  },

  // Header card style
  header: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: "white",
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "800" },
  sub: { marginTop: 4, color: "#555" },

  // Input row layout: input + button in a row
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  // Add button style
  addBtn: {
    backgroundColor: "#16a34a",
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 10,
  },
  addBtnText: { color: "white", fontWeight: "800" },

  // Each note row container
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    gap: 10,
  },

  // Checkbox style
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#16a34a",
    alignItems: "center",
    justifyContent: "center",
  },

  // Note text style
  itemText: { flex: 1, fontSize: 15 },

  // Applied only if done === true
  itemDone: {
    textDecorationLine: "line-through",
    color: "#6b7280",
  },

  // Delete button style
  delBtn: {
    backgroundColor: "#ef4444",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
});