interface CompassEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationEventConstructorWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function currentHeading(event: CompassEvent): number | null {
  if (typeof event.webkitCompassHeading === 'number') {
    return (event.webkitCompassHeading + 360) % 360;
  }
  if (typeof event.alpha === 'number') {
    return (360 - event.alpha) % 360;
  }
  return null;
}

export async function requestOrientationPermission(): Promise<boolean> {
  if (typeof DeviceOrientationEvent === 'undefined') return false;
  const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventConstructorWithPermission;
  if (typeof ctor.requestPermission !== 'function') return true;
  try {
    const result = await ctor.requestPermission();
    return result === 'granted';
  } catch {
    return false;
  }
}
