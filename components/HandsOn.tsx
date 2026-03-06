// @/components/HandsOn.tsx
"use client";
import { Check, Sparkles, BrainCircuit, CheckCircle2 } from "lucide-react";
import { ChangeEvent, useState } from "react";
import { stepperInfo, inputRules } from "@/data/handsOnData";

const HandsOn = () => {
  const [inputValue, setInputValue] = useState("");
  const [isNameValid, setIsNameValid] = useState(false);

  const nameHandler = (e: ChangeEvent<HTMLInputElement>): void => {
    const inputValue = e.target.value;
    setInputValue(inputValue);

    // Only consider valid if input is not empty AND all rules pass
    if (!inputValue.trim()) {
      setIsNameValid(false);
      return;
    }

    const isValid = inputRules.every((rule) => rule.rule(inputValue));
    setIsNameValid(isValid);
  };

  return (
    <section className="w-full flex flex-col lg:flex-row items-center px-4 sm:px-6 md:px-10 lg:px-30 py-10 sm:py-16 lg:py-20 relative min-h-screen max-w-screen overflow-hidden">
      <div className="w-full lg:w-1/2 p-2 sm:p-4 mb-8 lg:mb-0">
        <div className="relative flex flex-col justify-center p-4 sm:p-6 md:p-12 lg:p-8 gap-y-4 sm:gap-y-6 md:gap-y-8 lg:gap-y-6 bg-gray-950 rounded-lg shadow-lg min-h-[60vh] sm:min-h-[40vh] lg:min-h-[70vh]">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-4xl text-white max-w-md md:max-w-lg">
            <span className="text-secondary font-bold">Tulis Namamu</span> dalam
            Aksara Jawa!
          </h1>
          <p className="text-base sm:text-lg text-white/60 max-w-md">
            Penasaran namamu terlihat dalam aksara Jawa? Coba langsung pada
            panel samping
          </p>

          {/* Stepper */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-x-6 md:gap-x-8 mt-2">
            {stepperInfo.map((step, index) => (
              <div key={index} className="flex items-center gap-x-3 sm:gap-x-4">
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    step.isComplete
                      ? "bg-secondary text-white"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {step.isComplete ? (
                    <Check size={14} className="sm:w-4 sm:h-4 text-white" />
                  ) : (
                    <span className="text-xs sm:text-sm">{index + 1}</span>
                  )}
                </div>
                <span
                  className={`text-sm sm:text-base ${step.isComplete ? "text-white" : "text-white/60"}`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>

          {/* Information text */}
          <div className="flex items-center gap-x-3 sm:gap-x-4 mt-4 sm:mt-6">
            <BrainCircuit
              size={20}
              className="sm:w-6 sm:h-6 text-secondary text-shadow text-shadow-lg text-shadow-primary/50 shrink-0"
            />
            {/* <span className="text-white/60">Fitur ini menggunakan AI</span> */}
            <span className="text-xs sm:text-sm md:text-base text-white/60">
              Fitur ini masih dalam tahap perbaikan!!!
            </span>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center">
        {/* Input Section */}
        <div className="w-full flex flex-col items-center py-4 sm:py-6 md:py-8 gap-y-4 sm:gap-y-6 md:gap-y-8 px-4">
          <p className="text-xl sm:text-2xl font-medium text-gray-600 text-center">
            Siapa nama panggilanmu?
          </p>
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Masukkan nama panggilan"
              value={inputValue}
              onChange={nameHandler}
              className="bg-gray-100 rounded-full px-4 sm:px-6 py-3 sm:py-4 w-full pr-14 sm:pr-16 border-none outline-none text-sm sm:text-base text-gray-700 placeholder-gray-400 focus:ring-1 focus:ring-gray-300 transition-all duration-300 ease-out"
            />
            <button
              className={`absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 ${
                isNameValid
                  ? "bg-primary text-white hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 cursor-pointer"
                  : "bg-gray-300 text-gray-600"
              } rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition-all ease-out duration-300`}
            >
              <Sparkles size={18} className="sm:w-5 sm:h-5 text-white" />
            </button>
          </div>
          {/* Validation Rules */}
          <div className="flex flex-wrap gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-3 sm:gap-y-4 w-full max-w-2xl justify-center items-center">
            {inputRules.map((rule, index) => {
              const isValid = rule.rule(inputValue);
              return (
                <div
                  key={index}
                  className="flex items-center gap-x-2 sm:gap-x-3 text-xs sm:text-sm"
                >
                  <CheckCircle2
                    size={18}
                    className={`sm:w-5 sm:h-5 shrink-0 text-gray-500 ${
                      isValid && inputValue ? "text-green-700" : "text-gray-400"
                    }`}
                  />
                  <span className="text-gray-600">{rule.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HandsOn;
