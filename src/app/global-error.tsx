"use client";

import { FaultScreen } from "@/components/fault-screen";
import "./globals.css";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ru">
      <body>
        <FaultScreen
          code="500"
          title="Тираж"
          titleEm="остановился"
          text="Страница Бирка Маркет не собралась. Обновите её или вернитесь в каталог."
          onRetry={reset}
        />
      </body>
    </html>
  );
}
