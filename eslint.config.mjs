import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import nextPlugin from "@next/eslint-plugin-next";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
    /* 除外するファイル/ディレクトリを指定 */
    globalIgnores([
        "next-env.d.ts",    // Next.js が自動生成する環境定義ファイル
        ".next/**",         // Next.jsのビルド出力ディレクトリ
        "out/**",           // Next.jsの静的エクスポートディレクトリ
        "node_modules/**",  // npmパッケージディレクトリ
        "build/**",         // ビルド成果物ディレクトリ
        "dist/**",          // 配布用ディレクトリ
    ]),

    /* Next.js + TypeScript + React 総合設定（Flat Config ネイティブ構成） */
    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommended,
            reactHooks.configs.flat.recommended,
            eslintReact.configs["recommended-typescript"],
            eslintReact.configs["disable-conflict-eslint-plugin-react-hooks"],
            nextPlugin.configs["core-web-vitals"],
        ],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.node,
                React: "readonly",
                NodeJS: "readonly",
            },
        },
        rules: {
            /* React Hooks ルール（既存の eslint-disable コメント保護のため react-hooks 側を正とする） */
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
            "react-hooks/set-state-in-effect": "error",
            "@eslint-react/rules-of-hooks": "off",
            "@eslint-react/exhaustive-deps": "off",
            "@eslint-react/set-state-in-effect": "off",

            /* 既存コードパターンに対する @eslint-react ルールの調整 */
            "@eslint-react/no-unnecessary-use-prefix": "off",
            "@eslint-react/no-array-index-key": "off",
            "@eslint-react/use-state": "off",
            "@eslint-react/purity": "off",

            /* 一般的なコード品質ルール */
            "no-irregular-whitespace": "warn",
            "no-useless-assignment": "off",
            "no-console": ["warn", {
                allow: ["warn", "error"],
            }],
            "prefer-const": "warn",

            /* TypeScript ルール */
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/explicit-function-return-type": "off",
            "@typescript-eslint/no-unused-vars": ["warn", {
                ignoreRestSiblings: true,
                argsIgnorePattern: "^_",
                varsIgnorePattern: "^_",
            }],
        },
    },
]);
