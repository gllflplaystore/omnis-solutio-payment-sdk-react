export const createOrder = async ({ amount, merchantId }: any) => {
  console.log("🟡 Creating order", { amount, merchantId });

  // MOCK delay
  await new Promise((r) => setTimeout(r, 500));

  return {
    orderId: "ORDER_" + Date.now(),
    amount,
    merchantId
  };
};
// interface CreateOrderParams {
//   amount: number;
//   merchantId: string;
// }

// export const createOrder = async ({
//   amount,
//   merchantId
// }: CreateOrderParams) => {
//   const res = await fetch("https://api.globalpg.in/payment/create", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ amount, merchantId })
//   });

//   if (!res.ok) throw new Error("Order creation failed");

//   return res.json();
// };
