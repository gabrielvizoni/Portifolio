import { CountUp } from "@/components/motion/count-up"
import { metrics } from "@/content/metrics"

export function DashboardPanel() {
  return (
    <div className="overflow-hidden rounded-panel border border-line">
      <div className="border-b border-line px-5 py-3">
        <span className="font-mono text-mono text-fg-3 uppercase">
          ~/ barbosa · números
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-px bg-line">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className={`bg-canvas p-5 ${metric.span === "full" ? "col-span-2" : ""}`}
          >
            <dt className="font-mono text-mono text-fg-3 uppercase">
              {metric.label}
            </dt>
            <dd className="text-h2 mt-3 text-fg">
              {typeof metric.value === "number" && metric.countUp ? (
                <CountUp end={metric.value} />
              ) : (
                <span>{metric.value}</span>
              )}
            </dd>
            <p className="mt-2 font-mono text-mono text-fg-3 uppercase">
              {metric.detail}
            </p>
          </div>
        ))}
      </dl>
    </div>
  )
}
