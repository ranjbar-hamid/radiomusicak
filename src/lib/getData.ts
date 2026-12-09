const API_URL =
  "https://script.google.com/macros/s/AKfycbz2ilrGauIAJoWzpZ3IcBv6gEato1hUWcC5p-1OJctJZcmwSIiLvrA5n5c8QZ9E5Mb3/exec?t=list&start=0&end=50";

export async function getData() {
  try {
    const r = await fetch(API_URL);
    return await r.json();
  } catch (e) {
    console.log("err")
    return [];
  }
}
