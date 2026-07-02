"use client";

import Countdown from "react-countdown";

export default function BirthdayCountdown() {
  const today = new Date();
  const currentYear = today.getFullYear();

  // Birthday: 3 July (month is 0-based, so July = 6)
  let birthday = new Date(currentYear, 6, 3, 0, 0, 0);

  // Is today the birthday?
  const isBirthday =
    today.getDate() === 3 && today.getMonth() === 6;

  // If the birthday has already passed this year,
  // countdown to next year's birthday.
  if (!isBirthday && today > birthday) {
    birthday = new Date(currentYear + 1, 6, 3, 0, 0, 0);
  }

  return (
    <section
      id="countdown"
      className="flex min-h-screen flex-col items-center justify-center bg-pink-50 px-6"
    >
      <h2 className="mb-8 text-5xl font-bold text-pink-600">
        {isBirthday ? "🎂 Today Is Your Day!" : "Countdown to Your Day"}
      </h2>

      {isBirthday ? (
        <div className="text-center">
          <h3 className="text-5xl font-bold text-pink-600">
            🎉 Happy Birthday Areeba ❤️
          </h3>

          <p className="mt-4 text-xl text-gray-600">
            Wishing you endless happiness, love, and beautiful memories.
          </p>
        </div>
      ) : (
        <Countdown
          date={birthday}
          renderer={({ days, hours, minutes, seconds }) => (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <TimeCard value={days} label="Days" />
              <TimeCard value={hours} label="Hours" />
              <TimeCard value={minutes} label="Minutes" />
              <TimeCard value={seconds} label="Seconds" />
            </div>
          )}
        />
      )}
    </section>
  );
}

function TimeCard({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-xl transition-transform duration-300 hover:scale-105">
      <h1 className="text-5xl font-bold text-pink-600">
        {value}
      </h1>

      <p className="mt-2 text-gray-600">
        {label}
      </p>
    </div>
  );
}