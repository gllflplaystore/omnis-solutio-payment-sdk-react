import React, { useState } from "react";
import PaymentModal from "./PaymentModal";
import { createOrder } from "../services/paymentApi";

export interface PaymentButtonProps {
  amount: number;
  merchantId: string;
  onSuccess: (data: any) => void;
  onFailure: (error: any) => void;
}

const PaymentButton: React.FC<PaymentButtonProps> = ({
  amount,
  merchantId,
  onSuccess,
  onFailure
}) => {
  const [open, setOpen] = useState(false);

  const startPayment = async () => {
    try {
      await createOrder({ amount, merchantId });
      setOpen(true);
    } catch (err) {
      onFailure(err);
    }
  };

  return (
    <>
      <button onClick={startPayment}>Pay ₹{amount}</button>

      {open && (
        <PaymentModal
          amount={amount}
          onClose={() => setOpen(false)}
          onSuccess={(data) => {
            setOpen(false);
            onSuccess(data);
          }}
        />
      )}
    </>
  );
};

export default PaymentButton;
