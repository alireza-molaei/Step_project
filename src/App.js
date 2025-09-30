import { useState } from "react";
import "./App.css";
const steps = [
  { label: "اطلاعات کاربر", desc: "محمد محمدی" },
  { label: "آدرس", desc: "تهران، میدان آزادی" },
  { label: "بازبینی", desc: "بررسی اطلاعات وارد شده" },
  { label: "تایید نهایی", desc: "آیا مایل به تایید اطلاعات هستید؟" },
];
export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  return (
    <div className="app">
      <h1>Steps</h1>

      {/* نوار پیشرفت */}
      <div className="steps__track">
        <div
          className="steps__progress"
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        ></div>
      </div>

      {/* لیست مراحل */}
      <ol className="steps__list">
        {steps.map((step, idx) => (
          <li
            key={idx}
            className={`step ${
              currentStep > idx
                ? "step--done"
                : currentStep === idx
                ? "step--current"
                : ""
            }`}
          >
            <div className="step__dot">{idx + 1}</div>
            <div className="step__label">{step.label}</div>
            <div className="step__desc">{currentStep === idx && step.desc}</div>
          </li>
        ))}
      </ol>

      {currentStep < steps.length - 1 ? (
        <div className="buttons">
          <button
            className="btn prev"
            onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
          >
            مرحله قبل
          </button>
          <button
            className="btn next"
            onClick={() => setCurrentStep((s) => Math.min(steps.length, s + 1))}
          >
            مرحله بعد
          </button>
        </div>
      ) : (
        <div className="buttons">
          {" "}
          <button
            className="btn next"
            onClick={() => setCurrentStep((s) => Math.min(steps.length, s + 1))}
          >
            تایید نهایی
          </button>
        </div>
      )}
    </div>
  );
}
