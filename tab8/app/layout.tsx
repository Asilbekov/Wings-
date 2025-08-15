import "../styles/globals.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
	title: "TAB-8 Assessment Platform",
	description: "Карьерный профиль за 45 минут — бесплатно и прозрачно",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="ru">
			<body>
				{children}
				<Analytics />
			</body>
		</html>
	);
}