import { Icon } from '@iconify/react';

// Date formatting utility
export const formatDate = (dateString: string, locale: string = 'en', dateFormat: string = 'dmySlash') => {
  if (!dateString || dateString.trim() === '') {
    return locale === 'en' ? 'Date not specified' : 'Fecha no especificada';
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return locale === 'en' ? 'Invalid date' : 'Fecha inválida';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  switch (dateFormat) {
    case 'mdySlash': return `${month}/${day}/${year}`;
    case 'ymdDash': return `${year}-${month}-${day}`;
    case 'dmyDot': return `${day}.${month}.${year}`;
    case 'dmySlash':
    default: return `${day}/${month}/${year}`;
  }
};

// Format a Date object using the selected date format
export const formatDateObj = (date: Date, dateFormat: string = 'dmySlash') => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  switch (dateFormat) {
    case 'mdySlash': return `${month}/${day}/${year}`;
    case 'ymdDash': return `${year}-${month}-${day}`;
    case 'dmyDot': return `${day}.${month}.${year}`;
    case 'dmySlash':
    default: return `${day}/${month}/${year}`;
  }
};

// Short date format for charts/compact displays
export const formatDateShort = (dateString: string, dateFormat: string = 'dmySlash') => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');

  switch (dateFormat) {
    case 'mdySlash': return `${month}/${day}`;
    case 'ymdDash': return `${month}-${day}`;
    case 'dmyDot': return `${day}.${month}`;
    case 'dmySlash':
    default: return `${day}/${month}`;
  }
};

// ==================================================
// NEW: Calendar Date Functions (for birth_date, vaccine_date, etc.)
// These use UTC methods to prevent timezone shifting bugs
// ==================================================

/**
 * Format a calendar date string (YYYY-MM-DD) for display
 * Uses UTC parsing to prevent day-shifting bugs across timezones
 * @param dateString - Date string in YYYY-MM-DD format
 * @param locale - Locale for error messages (en/es)
 * @param dateFormat - User's preferred date format
 */
export const formatCalendarDate = (
  dateString: string,
  locale: string = 'en',
  dateFormat: string = 'dmySlash'
): string => {
  if (!dateString || dateString.trim() === '') {
    return locale === 'en' ? 'Date not specified' : 'Fecha no especificada';
  }

  // Parse as UTC to prevent day shifting (add T00:00:00Z to force UTC)
  const date = new Date(dateString + 'T00:00:00Z');
  if (isNaN(date.getTime())) {
    return locale === 'en' ? 'Invalid date' : 'Fecha inválida';
  }

  // Use UTC methods to prevent timezone shifts
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();

  switch (dateFormat) {
    case 'mdySlash': return `${month}/${day}/${year}`;
    case 'ymdDash': return `${year}-${month}-${day}`;
    case 'dmyDot': return `${day}.${month}.${year}`;
    case 'dmySlash':
    default: return `${day}/${month}/${year}`;
  }
};

/**
 * Get a calendar date string in YYYY-MM-DD format from a Date object
 * Uses UTC methods to prevent timezone shifting bugs
 * Replaces the problematic pattern: new Date().toISOString().split('T')[0]
 * @param date - Date object (defaults to current date)
 */
export const getCalendarDateString = (date: Date = new Date()): string => {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// ==================================================
// NEW: Timestamp Functions (for created_at, updated_at, etc.)
// These convert UTC timestamps to user's timezone
// ==================================================

/**
 * Format a UTC timestamp for display in user's timezone
 * @param timestamp - ISO timestamp string (e.g., "2024-05-19T10:30:00Z")
 * @param timezone - IANA timezone name (e.g., "America/New_York")
 * @param locale - Locale for formatting (en/es/de)
 * @param dateFormat - User's preferred date format
 * @param includeTime - Whether to include time in output
 */
export const formatTimestamp = (
  timestamp: string,
  timezone: string,
  locale: string = 'en',
  dateFormat: string = 'dmySlash',
  includeTime: boolean = true
): string => {
  if (!timestamp || timestamp.trim() === '') {
    return locale === 'en' ? 'Date not specified' : 'Fecha no especificada';
  }

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) {
    return locale === 'en' ? 'Invalid date' : 'Fecha inválida';
  }

  try {
    // Use Intl.DateTimeFormat to convert to user's timezone
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      ...(includeTime && {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    };

    const formatter = new Intl.DateTimeFormat('en-CA', options); // Use en-CA for consistent YYYY-MM-DD format
    const parts = formatter.formatToParts(date);

    // Extract date parts
    const year = parts.find(p => p.type === 'year')?.value || '';
    const month = parts.find(p => p.type === 'month')?.value || '';
    const day = parts.find(p => p.type === 'day')?.value || '';
    const hour = parts.find(p => p.type === 'hour')?.value || '';
    const minute = parts.find(p => p.type === 'minute')?.value || '';

    // Format date according to user preference
    let formattedDate = '';
    switch (dateFormat) {
      case 'mdySlash':
        formattedDate = `${month}/${day}/${year}`;
        break;
      case 'ymdDash':
        formattedDate = `${year}-${month}-${day}`;
        break;
      case 'dmyDot':
        formattedDate = `${day}.${month}.${year}`;
        break;
      case 'dmySlash':
      default:
        formattedDate = `${day}/${month}/${year}`;
        break;
    }

    // Add time if requested
    if (includeTime && hour && minute) {
      formattedDate += ` ${hour}:${minute}`;
    }

    return formattedDate;
  } catch (error) {
    console.warn('Error formatting timestamp with timezone:', error);
    // Fallback to simple formatting without timezone conversion
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
};

// Size text conversion
export const getSizeText = (size: string, t?: (key: string) => string) => {
  if (!t) {
    // Fallback for backwards compatibility
    switch (size) {
      case 'small': return 'Pequeño';
      case 'medium': return 'Mediano';
      case 'large': return 'Grande';
      case 'extra_large': return 'Extra Grande';
      default: return size;
    }
  }
  
  switch (size) {
    case 'small': return t('pets.small');
    case 'medium': return t('pets.medium');
    case 'large': return t('pets.large');
    case 'extra_large': return t('pets.large'); // Using 'large' as fallback for extra_large
    default: return size;
  }
};

// Vaccine status colors
export const getVaccineStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'border-yellow-500/50 bg-yellow-900/10';
    case 'overdue':
      return 'border-red-500/50 bg-red-900/10';
    case 'completed':
    default:
      return 'border-green-500/50 bg-green-900/10';
  }
};

// Vaccine status badge data (JSX will be created in component)
export const getVaccineStatusBadgeData = (status: string) => {
  switch (status) {
    case 'pending':
      return {
        text: '⏳ Pendiente',
        className: 'px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-bold border border-yellow-500/30'
      };
    case 'overdue':
      return {
        text: '⚠️ Vencida',
        className: 'px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-bold border border-red-500/30'
      };
    case 'completed':
    default:
      return {
        text: '✅ Aplicada',
        className: 'px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold border border-green-500/30'
      };
  }
};

// Species emoji helper
export const getSpeciesEmoji = (species?: string) => {
  switch (species) {
    case 'dog': return '🐕';
    case 'cat': return '🐱';
    case 'bird': return '🦅';
    case 'rabbit': return '🐰';
    case 'hamster': return '🐹';
    case 'fish': return '🐠';
    default: return '🐕'; // fallback por defecto
  }
};

// Gender text helper
export const getGenderText = (gender: string) => {
  return gender === 'male' ? 'Macho' : 'Hembra';
};

// Neutered text helper
export const getNeuteredText = (neutered: boolean) => {
  return neutered ? 'Sí' : 'No';
};

// Current user helper
export const getCurrentUser = (): string => {
  try {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      return user.name || user.username || 'Usuario';
    }
  } catch (e) {
    console.log('Error parsing user data:', e);
  }
  return 'Usuario';
};

// Weight record helper for deworming/medication
export const addWeightRecord = async (petId: string, weight: number, date: string, notes: string) => {
  try {
    const currentUser = getCurrentUser();
    const token = localStorage.getItem('authToken');

    const headers: HeadersInit = {
      'Content-Type': 'application/json'
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const weightResponse = await fetch(`/api/pets/${petId}/weight`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({
        weight_kg: weight,
        measurement_date: date,
        notes: notes,
        added_by_user: currentUser
      })
    });

    if (!weightResponse.ok) {
      console.log('Warning: No se pudo guardar el registro de peso');
    }
  } catch (weightError) {
    console.log('Error al guardar registro de peso:', weightError);
  }
};