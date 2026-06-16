import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatCurrency, formatDate } from '../../utils/formatters';

const PIE_COLORS = ['#c9a84c', '#7c3f8e', '#dda349', '#36856d', '#5b667f'];

export default function SalesDashboard({ summary }) {
  return (
    <div className="dashboard-layout">
      <section className="stats-grid">
        <article className="surface-card stat-card">
          <span>Total ventas</span>
          <strong>{summary.totalSales}</strong>
          <small>Operaciones visibles para tu rol</small>
        </article>
        <article className="surface-card stat-card">
          <span>Facturación</span>
          <strong>{formatCurrency(summary.totalAmount)}</strong>
          <small>Total acumulado de la API</small>
        </article>
        <article className="surface-card stat-card">
          <span>Ticket medio</span>
          <strong>{formatCurrency(summary.averageTicket)}</strong>
          <small>Promedio por venta</small>
        </article>
      </section>

      <section className="chart-grid">
        <article className="surface-card chart-card">
          <div className="chart-card__header">
            <h3>Facturación mensual</h3>
            <p>Distribución por mes a partir de las ventas devueltas por la API.</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={summary.monthlySales}>
              <defs>
                <linearGradient id="salesArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: '#8a7d65', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8a7d65', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Area dataKey="amount" stroke="#c9a84c" fill="url(#salesArea)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </article>

        <article className="surface-card chart-card">
          <div className="chart-card__header">
            <h3>Ventas por cliente</h3>
            <p>Reparto del volumen según los clientes presentes en el dataset.</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={summary.customerDistribution} dataKey="amount" nameKey="name" innerRadius={58} outerRadius={90}>
                {summary.customerDistribution.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </article>

        <article className="surface-card chart-card chart-card--wide">
          <div className="chart-card__header">
            <h3>Número de ventas por mes</h3>
            <p>Conteo de operaciones agrupadas por fecha de venta.</p>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={summary.monthlySales}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: '#8a7d65', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8a7d65', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#7c3f8e" radius={[8, 8, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </article>
      </section>

      <section className="surface-card table-card">
        <div className="section-heading section-heading--compact">
          <p className="eyebrow">Actividad reciente</p>
          <h2>Ventas consumidas desde /api/sales</h2>
        </div>
        <div className="table-shell">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Descuento</th>
              </tr>
            </thead>
            <tbody>
              {summary.recentSales.map((sale) => (
                <tr key={sale.id}>
                  <td>#{sale.id}</td>
                  <td>{sale.customerName}</td>
                  <td>{formatDate(sale.saleDate)}</td>
                  <td>{formatCurrency(sale.totalAmount)}</td>
                  <td>{sale.discounted ? `${sale.discountMode || 'Aplicado'} ${sale.discountValue || 0}` : 'Sin descuento'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}