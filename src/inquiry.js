export async function sendInquiry(data) {
  data.set("form-name", "hill-haven-contact");
  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(data).toString(),
  });
  if (!response.ok) throw new Error("Inquiry submission failed");
}
