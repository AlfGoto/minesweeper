import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: [
      "src/lib/dates.ts",
      "src/lib/months.ts",
      "src/features/stats/components/local-date.tsx",
      "src/features/stats/components/month-countdown.tsx",
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.property.name=/^toLocale(Date|Time)?String$/]",
          message:
            "Use formatDate, formatDateTime or formatTime from @/lib/dates. For numbers, use Intl.NumberFormat.",
        },
        {
          selector:
            "MemberExpression[object.name='Intl'][property.name=/^(DateTimeFormat|DurationFormat|RelativeTimeFormat)$/]",
          message:
            "Use formatDate, formatDateTime or formatTime from @/lib/dates.",
        },
        {
          selector:
            "CallExpression[callee.property.name=/^get(UTC)?(Hours|Minutes|Seconds|Milliseconds)$/]",
          message: "Use formatDateTime or formatTime from @/lib/dates.",
        },
        {
          selector:
            ":matches(BinaryExpression[operator='/'], BinaryExpression[operator='%'])[right.raw=/^(60|3_?600|86_?400|60_?000|3_?600_?000|86_?400_?000)$/]",
          message:
            "Don't split a duration by hand. Use formatTime from @/lib/dates.",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
