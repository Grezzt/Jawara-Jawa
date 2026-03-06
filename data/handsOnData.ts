// @/data/handsOnData.ts
export const stepperInfo = [
  {
    label: "Masukkan nama",
    isComplete: true,
  },
  {
    label: "Tuliskan",
    isComplete: false,
  },
  {
    label: "Bagikan",
    isComplete: false,
  },
];

export const inputRules = [
  {
    label: "Hanya huruf",
    rule: (input: string): boolean => {
      if (!input) return false;
      const regex = /^[A-Za-z]+$/;
      return regex.test(input);
    },
  },
  {
    label: "Tidak ada spasi",
    rule: (input: string): boolean => {
      if (!input) return false;
      return !input.includes(" ");
    },
  },
  {
    label: "Tidak ada karakter khusus",
    rule: (input: string): boolean => {
      if (!input) return false;
      const regex = /^[A-Za-z]+$/;
      return regex.test(input);
    },
  },
  {
    label: "Tidak lebih dari 5 suku kata",
    rule: (input: string): boolean => {
      if (!input) return false;
      const vowelGroups = input.toLowerCase().match(/[aiueo]+/g);
      const syllableCount = vowelGroups ? vowelGroups.length : 0;
      if (syllableCount === 0) return false;
      return syllableCount <= 5;
    },
  },
  {
    label: "Terdapat pada Aksara Jawa",
    rule: (input: string): boolean => {
      if (!input) return false;

      const JawaChars = [
        "h",
        "n",
        "r",
        "t",
        "b",
        "w",
        "m",
        "l",
        "p",
        "s",
        "d",
        "g",
        "j",
        "y",
        "a",
        "i",
        "u",
        "e",
        "o",
      ];

      const lowerInput = input.toLowerCase();
      let processedInput = lowerInput;
      processedInput = processedInput.replace(/ng/g, "ŋ");
      processedInput = processedInput.replace(/ny/g, "ñ");

      for (let char of processedInput) {
        if (char === "ŋ" || char === "ñ") continue;
        if (!JawaChars.includes(char)) {
          return false;
        }
      }
      return true;
    },
  },
];
