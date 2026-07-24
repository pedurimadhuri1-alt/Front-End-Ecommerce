// import API from "./axios";

// export const checkout = () => {
//     return API.post("/checkout");
// };

// export const verifyPayment = (data) => {
//     return API.post("/verify-payment", data);
// };

import API from "./axios";

export const checkout = () =>
    API.post("/payment/checkout");

export const verifyPayment = (data) =>
    API.post("/payment/verify-payment", data);