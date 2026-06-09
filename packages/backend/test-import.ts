async function test() {
  try {
    const dataStore = await import("./src/data-store.js");
    console.log("Success:", Object.keys(dataStore));
  } catch (e) {
    console.error("Error:", e);
  }
}
test();
