import { config } from "@spark/eslint-config/react-internal";

/** @type {import("eslint").Linter.Config} */
export default [
  ...config,
  {
    rules: {
      "react/prop-types": "off", // TypeScript handles prop validation
    },
  },
];