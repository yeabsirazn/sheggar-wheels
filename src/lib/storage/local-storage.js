export function getLocalData(key, fallback = []) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const storedData = localStorage.getItem(key);

    return storedData ? JSON.parse(storedData) : fallback;
  } catch (error) {
    console.error("Could not read local storage:", error);
    return fallback;
  }
}

export function setLocalData(key, data) {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save local storage:", error);
    return false;
  }
}