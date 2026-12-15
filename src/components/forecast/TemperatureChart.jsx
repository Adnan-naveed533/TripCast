import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export default function TemperatureChart({ days }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          7-Day Temperature Trend (°C)
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Daily high and low temperatures across the next 7 days
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={days} margin={{ top: 8, right: 16, left: -12, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
            <XAxis
              dataKey="shortDate"
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5e1' }}
            />
            <YAxis
              unit="°"
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '0.75rem',
                color: '#f8fafc',
                fontSize: '12px',
              }}
              formatter={(value, name) => [`${value}°C`, name]}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
            <Line
              type="monotone"
              dataKey="maxTemp"
              name="Max Temp (°C)"
              stroke="#f97316"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#f97316' }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="minTemp"
              name="Min Temp (°C)"
              stroke="#0ea5e9"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#0ea5e9' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
