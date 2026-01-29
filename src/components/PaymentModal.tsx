import React from "react";

interface PaymentModalProps {
  amount: number;
  onClose: () => void;
  onSuccess: (data: any) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  amount,
  onClose,
  onSuccess
}) => {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)" }}>
      <div style={{ background: "#fff", padding: 20 }}>
        <h3>Pay ₹{amount}</h3>
        <button
          onClick={() =>
            onSuccess({ paymentId: "PAY_" + Date.now(), status: "SUCCESS" })
          }
        >
          Pay Now
        </button>
        <br />
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default PaymentModal;
