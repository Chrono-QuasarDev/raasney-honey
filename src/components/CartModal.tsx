import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useCart } from "../context/useCart";
import { MOMO_OPERATORS, type MomoOperator } from "../data/products";
import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";

type CheckoutStep = "summary" | "address" | "payment" | "otp" | "success";

interface CartModalProps {
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Anchored popup under the navbar cart button handling the 5-step
 * Cart Summary -> Delivery Address -> Order Payment -> OTP -> Success flow.
 */
export default function CartModal({ triggerRef }: CartModalProps) {
  const {
    items,
    isCartOpen,
    totalItems,
    totalPrice,
    closeCart,
    updateQuantity,
    clearCart,
    getVariant,
  } = useCart();

  const panelRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [step, setStep] = useState<CheckoutStep>("summary");

  // Checkout form state
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryPhone, setDeliveryPhone] = useState("");
  const [operator, setOperator] = useState<MomoOperator["id"]>("mtn");
  const [momoNumber, setMomoNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");

  // Light-dismiss on Escape or click outside the popup (ignoring the cart trigger button)
  useEffect(() => {
    if (!isCartOpen) return;

    const dismiss = () => {
      if (step === "success") clearCart();
      setStep("summary");
      closeCart();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (triggerRef?.current?.contains(target)) return;
      dismiss();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isCartOpen, step, closeCart, clearCart, triggerRef]);

  if (!isCartOpen) return null;

  const handleClose = () => {
    if (step === "success") {
      clearCart();
    }
    setStep("summary");
    closeCart();
  };

  const handleAddressSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!momoNumber && deliveryPhone) {
      setMomoNumber(deliveryPhone);
    }
    setStep("payment");
  };

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOtpCode("");
    setStep("otp");
  };

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep("success");
  };

  const handleDone = () => {
    clearCart();
    setStep("summary");
    closeCart();
  };

  const stepTitles: Record<CheckoutStep, string> = {
    summary: "CART SUMMARY",
    address: "DELIVERY ADDRESS",
    payment: "ORDER PAYMENT",
    otp: "OTP",
    success: "Payment success!",
  };

  const selectedOperator =
    MOMO_OPERATORS.find((op) => op.id === operator) ?? MOMO_OPERATORS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--primary-color)]/45 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <dialog
        ref={panelRef}
        open
        aria-labelledby={titleId}
        className="animate-modal-pop relative m-0 w-full max-w-[360px] rounded-2xl bg-[var(--surface)] p-6 text-[var(--text)] shadow-[0_24px_60px_rgba(32,31,30,0.28)] border border-black/5"
      >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        {step !== "success" ? (
          <h2
            id={titleId}
            className="text-sm font-bold tracking-wide text-[var(--primary-color)] uppercase"
          >
            {stepTitles[step]}
          </h2>
        ) : (
          <span aria-hidden="true" />
        )}

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close cart popup"
          className="p-1.5 -mr-1.5 rounded-full text-rose-500 hover:bg-rose-50 transition-colors"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Step 1: Cart Summary */}
      {step === "summary" && (
        <div key="summary" className="animate-step-enter">
          {items.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-[var(--text-muted)] mb-4">
                Your cart is currently empty.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="px-6 py-2.5 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold"
              >
                Browse Honey
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-4 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => {
                  const variant = getVariant(item.variantId);
                  return (
                    <li
                      key={item.variantId}
                      className="flex items-center gap-4 pb-4 border-b border-black/10"
                    >
                      <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="w-12 h-12 rounded-full bg-[var(--accent)]"
                        />
                        <img
                          src={variant.image}
                          alt={`${variant.name} (${variant.sizeLabel})`}
                          className="absolute inset-0 w-full h-full object-contain drop-shadow"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[var(--primary-color)] leading-tight">
                          {variant.name}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {variant.sizeLabel} • GH₵{variant.price}
                        </p>

                        <div className="flex items-center gap-3 mt-2.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${variant.sizeLabel}`}
                            onClick={() => updateQuantity(item.variantId, -1)}
                            className="w-5 h-5 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center hover:opacity-85"
                          >
                            <MinusIcon className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-xs font-semibold tabular-nums w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${variant.sizeLabel}`}
                            onClick={() => updateQuantity(item.variantId, 1)}
                            className="w-5 h-5 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center hover:opacity-85"
                          >
                            <PlusIcon className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>Size</span>
                  <span className="font-semibold text-[var(--primary-color)]">
                    {items
                      .map((i) => getVariant(i.variantId).sizeLabel)
                      .join(", ")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>Item&apos;s total ({totalItems})</span>
                  <span className="font-bold text-[var(--primary-color)]">
                    GH₵{totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep("address")}
                className="mt-6 w-full py-3 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Checkout (GH₵{totalPrice.toFixed(2)})
              </button>
            </>
          )}
        </div>
      )}

      {/* Step 2: Delivery Address */}
      {step === "address" && (
        <form onSubmit={handleAddressSubmit} className="space-y-3.5">
          <div>
            <label htmlFor="checkout-name" className="sr-only">
              Full Name
            </label>
            <input
              id="checkout-name"
              name="fullName"
              type="text"
              required
              autoFocus
              autoComplete="name"
              placeholder="Full Name*"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/20 focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <div>
            <label htmlFor="checkout-address" className="sr-only">
              Delivery Address
            </label>
            <input
              id="checkout-address"
              name="address"
              type="text"
              required
              autoComplete="street-address"
              placeholder="Delivery Address*"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/20 focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <div>
            <label htmlFor="checkout-phone" className="sr-only">
              Phone Number
            </label>
            <input
              id="checkout-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+233 24 000 0000"
              value={deliveryPhone}
              onChange={(e) => setDeliveryPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/20 focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <p className="text-[11px] text-[var(--text-muted)] leading-snug">
            Delivery cost will be determined by location and confirmed by rider.
          </p>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep("summary")}
              className="px-4 py-2.5 rounded-full border border-black/15 text-xs font-semibold hover:bg-black/5"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold hover:opacity-90"
            >
              Confirm Order
            </button>
          </div>
        </form>
      )}

      {/* Step 3: Order Payment (MoMo Operator + Number) */}
      {step === "payment" && (
        <form onSubmit={handlePaymentSubmit} className="space-y-4">
          <fieldset>
            <legend className="text-xs font-medium text-[var(--text-muted)] mb-2">
              Select your operator
            </legend>
            <div className="space-y-2">
              {MOMO_OPERATORS.map((op) => {
                const isSelected = operator === op.id;
                return (
                  <label
                    key={op.id}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-colors ${isSelected
                      ? "border-[var(--primary-color)] bg-black/[0.03]"
                      : "border-black/15 hover:border-black/30"
                      }`}
                  >
                    <input
                      type="radio"
                      name="operator"
                      value={op.id}
                      checked={isSelected}
                      onChange={() => setOperator(op.id)}
                      className="sr-only"
                    />
                    <span
                      className="w-7 h-5 rounded text-[9px] font-extrabold flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: op.badgeColor,
                        color: op.textColor,
                      }}
                    >
                      {op.shortCode}
                    </span>
                    <span className="text-xs font-bold tracking-wide text-[var(--primary-color)] flex-1">
                      {op.label}
                    </span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[var(--primary-color)]"
                      />
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="momo-number"
              className="block text-[11px] text-[var(--text-muted)] mb-1"
            >
              {selectedOperator.label} MoMo Number
            </label>
            <input
              id="momo-number"
              name="momoNumber"
              type="tel"
              required
              autoFocus
              autoComplete="tel"
              placeholder="+233 Insert mobile number without 0"
              value={momoNumber}
              onChange={(e) => setMomoNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/20 focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStep("address")}
              className="px-4 py-2.5 rounded-full border border-black/15 text-xs font-semibold hover:bg-black/5"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold hover:opacity-90"
            >
              Confirm Momo Number
            </button>
          </div>
        </form>
      )}

      {/* Step 4: OTP Verification (Single accessible numeric input) */}
      {step === "otp" && (
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div>
            <label htmlFor="otp-input" className="sr-only">
              4-digit verification code
            </label>
            <p
              id="otp-hint"
              className="text-xs text-[var(--text-muted)] mb-3 leading-relaxed"
            >
              Please enter the 4-digit code that was sent to{" "}
              <span className="font-semibold text-[var(--primary-color)]">
                {momoNumber || "+233 *** ***"}
              </span>
              .
            </p>
            <input
              id="otp-input"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{4}"
              maxLength={4}
              required
              autoFocus
              aria-describedby="otp-hint"
              placeholder="0000"
              value={otpCode}
              onChange={(e) =>
                setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              className="otp-single-input w-full text-center rounded-lg border border-black/20 px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold hover:opacity-90"
          >
            PAY NOW: GH₵{totalPrice.toFixed(2)}
          </button>
        </form>
      )}

      {/* Step 5: Payment Success */}
      {step === "success" && (
        <div className="py-4 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center shadow-md">
            <CheckIcon className="w-7 h-7" />
          </div>
          <h2
            id={titleId}
            className="text-lg font-extrabold text-[var(--primary-color)]"
          >
            {stepTitles.success}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            Thank you for paying! Your Raasney Honey order is on its way.
          </p>
          <button
            type="button"
            onClick={handleDone}
            className="mt-2 px-8 py-2.5 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold hover:opacity-90"
          >
            Done
          </button>
        </div>
      )}
      </dialog>
    </div >
  );
}
