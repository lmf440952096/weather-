export function formatTemperature(value: number): string {
  return `${Math.round(value)}°`;
}

export function formatWindSpeed(value: number): string {
  return `${value.toFixed(1)} m/s`;
}

export function formatVisibility(value: number): string {
  if (!Number.isFinite(value) || value <= 0) {
    return '--';
  }

  return `${(value / 1000).toFixed(1)} km`;
}

export function formatDateLabel(date: string): string {
  const target = new Date(date);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  if (target.toDateString() === today.toDateString()) {
    return '今天';
  }

  if (target.toDateString() === tomorrow.toDateString()) {
    return '明天';
  }

  return new Intl.DateTimeFormat('zh-CN', {
    weekday: 'short',
    month: 'numeric',
    day: 'numeric',
  }).format(target);
}

export function weatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}
