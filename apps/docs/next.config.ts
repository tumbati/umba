import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
	outputFileTracingIncludes: { "/components/[slug]": ["./examples/*.tsx"] },
};

export default nextConfig;
