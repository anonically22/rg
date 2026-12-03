/**
 * Escape HTML special characters for safe static template rendering.
 */
export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Compute a relative URL from a page's directory depth to a root-relative target.
 * Examples:
 *   rel('/', '/about/') -> 'about/'
 *   rel('/batches/2025-28/', '/') -> '../../'
 *   rel('/batches/2025-28/students/aarav-mehta/', '/public/images/foo.svg') -> '../../../../images/foo.svg'
 */
export function rel(currentPath, targetPath) {
  if (/^https?:\/\//i.test(targetPath) || targetPath.startsWith('mailto:') || targetPath.startsWith('tel:')) {
    return targetPath;
  }
  const cleanCurrent = currentPath.replace(/^\/+|\/+$/g, '');
  const depth = cleanCurrent ? cleanCurrent.split('/').length : 0;
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  const cleanTarget = targetPath.replace(/^\/+/, '');
  return cleanTarget ? `${prefix}${cleanTarget}` : prefix;
}
