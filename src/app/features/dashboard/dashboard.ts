import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface Metric {
  label: string;
  value: string;
  change: string;
  tone: 'purple' | 'green' | 'amber';
}

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  protected readonly metrics = signal<readonly Metric[]>([
    { label: 'Gross sales', value: '$24,680', change: '+12.5%', tone: 'purple' },
    { label: 'Orders', value: '1,248', change: '+8.2%', tone: 'green' },
    { label: 'Average order', value: '$19.78', change: '+3.1%', tone: 'amber' },
  ]);

  protected readonly recentOrders = signal([
    { id: 'SO-1048', customer: 'Walk-in customer', total: '$84.20', status: 'Paid', time: '10:42 AM' },
    { id: 'SO-1047', customer: 'Maria Santos', total: '$126.50', status: 'Paid', time: '10:38 AM' },
    { id: 'SO-1046', customer: 'John Reyes', total: '$42.00', status: 'Pending', time: '10:31 AM' },
  ]);
}
